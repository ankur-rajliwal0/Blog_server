import express from "express";

import {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";


import adminOnly from "../middleware/adminMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import verifytoken from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC
router.get(
  "/",
  getBlogs
);

router.get(
  "/:id",
  getBlogById
);

// ADMIN
router.post(
  "/",
  verifytoken,
  adminOnly,
  upload.single("image"),
  createBlog
);

router.put(
  "/:id",
  verifytoken,
  adminOnly,
  upload.single("image"),
  updateBlog
);

router.delete(
  "/:id",
  verifytoken,
  adminOnly,
  deleteBlog
);

export default router;