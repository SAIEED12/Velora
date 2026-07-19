import express from "express";
import {
  getProductReviews,
  getFeaturedReviews,
  addReview
} from "../controllers/reviewController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/product/:productId", getProductReviews);
router.get("/featured", getFeaturedReviews);
router.post("/", requireAuth, addReview);

export default router;
