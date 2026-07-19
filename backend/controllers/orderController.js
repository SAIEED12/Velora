import * as OrderModel from "../models/Order.js";
import * as CartModel from "../models/Cart.js";

export const placeOrder = async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress, paymentMethod, bkashTransactionId } = req.body;
    const userId = req.user.id;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    if (paymentMethod === "bkash") {
      if (!bkashTransactionId) {
        return res.status(400).json({ message: "bKash transaction ID is required" });
      }
      const isDuplicate = await OrderModel.checkDuplicateBkashTxn(bkashTransactionId);
      if (isDuplicate) {
        return res.status(400).json({ message: "Duplicate bKash transaction ID" });
      }
    }

    const orderData = {
      userId,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
      bkashTransactionId: paymentMethod === "bkash" ? bkashTransactionId : null,
    };

    const result = await OrderModel.createOrder(orderData);
    await CartModel.clearCart({ userId });

    res.status(201).json({ message: "Order placed successfully", orderId: result.insertedId });
  } catch (error) {
    res.status(500).json({ message: "Failed to place order" });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 10 } = req.query;
    const result = await OrderModel.getOrdersByUser(userId, { page, limit });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

export const getOrder = async (req, res) => {
  try {
    const order = await OrderModel.getOrderById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.userId !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch order" });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const result = await OrderModel.getAllOrders({ page, limit });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: "Status is required" });
    
    await OrderModel.updateOrderStatus(req.params.id, status);
    res.json({ message: "Order status updated" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update order status" });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    await OrderModel.cancelOrder(req.params.id);
    res.json({ message: "Order cancelled" });
  } catch (error) {
    res.status(500).json({ message: "Failed to cancel order" });
  }
};
