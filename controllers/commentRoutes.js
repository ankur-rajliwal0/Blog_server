import express from "express";

import {
  getComments,
  createComment,
  deleteComment,
} from "../controllers/commentController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/:blogId",
  getComments
);

router.post(
  "/:blogId",
  protect,
  createComment
);

router.delete(
  "/:id",
  protect,
  deleteComment
);

export default router;