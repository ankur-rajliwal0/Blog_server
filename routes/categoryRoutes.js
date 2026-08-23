import express from "express";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

import verifytoken from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";


const router = express.Router();

router.get(
  "/",
  getCategories
);

router.post(
  "/",
  verifytoken,
  adminOnly,
  createCategory
);

router.put(
  "/:id",
  verifytoken,
  adminOnly,
  updateCategory
);

router.delete(
  "/:id",
  verifytoken,
  adminOnly,
  deleteCategory
);

export default router;