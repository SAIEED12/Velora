import express from "express";
import {
  placeOrder,
  getMyOrders,
  getOrder,
  getAllOrders,
  updateStatus,
  cancelOrder
} from "../controllers/orderController.js";
import { requireAuth, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", requireAuth, placeOrder);
router.get("/my", requireAuth, getMyOrders);
router.get("/:id", requireAuth, getOrder);

router.get("/", requireAdmin, getAllOrders);
router.patch("/:id/status", requireAdmin, updateStatus);
router.patch("/:id/cancel", requireAdmin, cancelOrder);

export default router;
