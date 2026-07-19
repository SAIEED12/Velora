import express from "express";
import {
  listProducts,
  getFeatured,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  toggleStock
} from "../controllers/productController.js";
import { requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", listProducts);
router.get("/featured", getFeatured);
router.get("/:id", getProduct);

router.post("/", requireAdmin, createProduct);
router.patch("/:id", requireAdmin, updateProduct);
router.delete("/:id", requireAdmin, deleteProduct);
router.patch("/:id/stock", requireAdmin, toggleStock);

export default router;
