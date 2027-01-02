import express from "express";

import {
  register,
  login,
  logout,
  getUser,
  updatePassword,
  getMe,
} from "../controllers/userControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/user/:id", authMiddleware, getUser);
router.put("/update-password", authMiddleware, updatePassword);
router.get("/me", authMiddleware, getMe);

export default router;
