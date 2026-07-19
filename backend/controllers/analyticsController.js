import * as ProductModel from "../models/Product.js";
import * as OrderModel from "../models/Order.js";
import { getDb } from "../config/db.js";

export const getSummary = async (req, res) => {
  try {
    const totalProducts = await ProductModel.getProductCount();
    const totalOrders = await OrderModel.getOrderCount();
    const totalRevenue = await OrderModel.getTotalRevenue();
    const totalUsers = await getDb().collection("user").countDocuments(); // better-auth uses 'user' collection
    
    res.json({
      totalRevenue,
      totalProducts,
      totalOrders,
      totalUsers
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch analytics summary" });
  }
};

export const getMonthlySales = async (req, res) => {
  try {
    const monthlySales = await OrderModel.getMonthlyRevenue();
    res.json(monthlySales);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch monthly sales" });
  }
};
