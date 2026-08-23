import express from "express";

import {
  registerUser,
  loginUser,
  getMe,
  logoutUser,
  getAllUsers,
} from "../controllers/authController.js";

import adminMiddleware from "../middleware/adminMiddleware.js"
import verifytoken from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/register",
  registerUser
);

router.post(
  "/login",
  loginUser
);

router.get(
  "/me",
  verifytoken,
  getMe
);

router.post(
  "/logout",
  logoutUser
);

router.get("/getalluser",
  verifytoken, adminMiddleware,getAllUsers
)

export default router;