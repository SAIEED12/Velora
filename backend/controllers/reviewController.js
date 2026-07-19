import * as ReviewModel from "../models/Review.js";
import * as OrderModel from "../models/Order.js";
import { getDb } from "../config/db.js";

export const getProductReviews = async (req, res) => {
  try {
    const reviews = await ReviewModel.getReviewsByProduct(req.params.productId);
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};

export const getFeaturedReviews = async (req, res) => {
  try {
    const reviews = await ReviewModel.getFeaturedReviews();
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch featured reviews" });
  }
};

export const addReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const userId = req.user.id;
    const userName = req.user.name || "Anonymous";

    if (!rating || !comment) {
      return res.status(400).json({ message: "Rating and comment are required" });
    }

    // Check if already reviewed
    const hasReviewed = await ReviewModel.hasUserReviewed(productId, userId);
    if (hasReviewed) {
      return res.status(400).json({ message: "You have already reviewed this product" });
    }

    // Check if user purchased the product
    const orders = await OrderModel.getOrdersByUser(userId, { limit: 100 });
    let hasPurchased = false;
    for (const order of orders.orders) {
      if (order.status === "delivered" && order.items.some(item => String(item.productId) === String(productId))) {
        hasPurchased = true;
        break;
      }
    }

    if (!hasPurchased) {
      return res.status(403).json({ message: "You must purchase and receive this product before reviewing" });
    }

    const reviewData = {
      productId: String(productId),
      userId: String(userId),
      userName,
      rating: Number(rating),
      comment,
    };

    const result = await ReviewModel.createReview(reviewData);
    res.status(201).json({ message: "Review added successfully", id: result.insertedId });
  } catch (error) {
    res.status(500).json({ message: "Failed to add review" });
  }
};
