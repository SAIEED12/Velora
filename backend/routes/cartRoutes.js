import express from "express";
import {
  getCart,
  addItem,
  updateItem,
  removeItem,
  mergeCart
} from "../controllers/cartController.js";
import { optionalAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Optional Auth since cart can be for guest or user
router.use(optionalAuth);

router.get("/", getCart);
router.post("/items", addItem);
router.patch("/items/:itemId", updateItem);
router.delete("/items/:itemId", removeItem);
router.post("/merge", mergeCart);

export default router;
