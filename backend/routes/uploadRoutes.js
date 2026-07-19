import express from "express";
import multer from "multer";
import { uploadImage } from "../controllers/uploadController.js";
import { requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/image", requireAdmin, upload.single("image"), uploadImage);

export default router;
