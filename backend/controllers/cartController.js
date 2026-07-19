import * as CartModel from "../models/Cart.js";
import { v4 as uuidv4 } from "uuid";

const getIdentifier = (req, res) => {
  if (req.user) {
    return { userId: req.user.id };
  }
  
  let sessionId = req.cookies?.cartSessionId || req.headers['x-cart-session-id'];
  if (!sessionId) {
    sessionId = uuidv4();
    res.cookie("cartSessionId", sessionId, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 }); // 30 days
  }
  return { sessionId };
};

export const getCart = async (req, res) => {
  try {
    const identifier = getIdentifier(req, res);
    const cart = await CartModel.getCart(identifier);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to get cart" });
  }
};

export const addItem = async (req, res) => {
  try {
    const identifier = getIdentifier(req, res);
    const item = req.body;
    
    if (!item.productId || !item.quantity || !item.size) {
      return res.status(400).json({ message: "Product ID, quantity, and size are required" });
    }
    
    const cart = await CartModel.addToCart(identifier, item);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to add item to cart" });
  }
};

export const updateItem = async (req, res) => {
  try {
    const identifier = getIdentifier(req, res);
    const { itemId } = req.params;
    const { quantity } = req.body;
    
    if (quantity === undefined) {
      return res.status(400).json({ message: "Quantity is required" });
    }
    
    const cart = await CartModel.updateCartItem(identifier, itemId, quantity);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to update item" });
  }
};

export const removeItem = async (req, res) => {
  try {
    const identifier = getIdentifier(req, res);
    const { itemId } = req.params;
    
    const cart = await CartModel.removeCartItem(identifier, itemId);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to remove item" });
  }
};

export const mergeCart = async (req, res) => {
  try {
    const sessionId = req.cookies?.cartSessionId || req.headers['x-cart-session-id'];
    if (sessionId && req.user) {
      await CartModel.mergeCarts(sessionId, req.user.id);
      res.clearCookie("cartSessionId");
    }
    const cart = await CartModel.getCart({ userId: req.user.id });
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to merge cart" });
  }
};
