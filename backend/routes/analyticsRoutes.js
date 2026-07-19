import express from "express";
import { getSummary, getMonthlySales } from "../controllers/analyticsController.js";
import { requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(requireAdmin);

router.get("/summary", getSummary);
router.get("/monthly-sales", getMonthlySales);

export default router;
