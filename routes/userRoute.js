import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  activateUser,
  createPassword,
  sendVerificationLink,
  verifyEmail,
  loginUser,
  getCrews,
  getContractors,
  getAdmins,
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post(
  "/activate",
  authMiddleware,
  rbacMiddleware("user", "activate"),
  activateUser,
);
userRouter.post(
  "/sendVerification",
  authMiddleware,
  rbacMiddleware("user", "create"),
  sendVerificationLink,
);
userRouter.post("/login", loginUser);
userRouter.post(
  "/createPassword",
  authMiddleware,
  rbacMiddleware(),
  createPassword,
);
userRouter.get("/verifyEmail/:token", verifyEmail);
userRouter.get("crews", authMiddleware("crews", "view"), getCrews);

export default userRouter;
