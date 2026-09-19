import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { rbacMiddleware } from "../middleware/rbacMiddleware.js";
import {
  activateUser,
  createPassword,
  sendVerificationLink,
  verifyEmail,
  loginUser,
  getNewUsers,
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
userRouter.post("/createPassword", authMiddleware, createPassword);
userRouter.get("/verifyEmail/:token", verifyEmail);
userRouter.get(
  "/newUsers",
  authMiddleware,
  rbacMiddleware("users", "create"),
  getNewUsers,
);
userRouter.get(
  "/crews",
  authMiddleware,
  rbacMiddleware("crews", "view"),
  getCrews,
);
userRouter.get(
  "/contractors",
  authMiddleware,
  rbacMiddleware("contractors", "view"),
  getContractors,
);
userRouter.get(
  "/admins",
  authMiddleware,
  rbacMiddleware("admins", "view"),
  getAdmins,
);

export default userRouter;
