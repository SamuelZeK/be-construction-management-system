import express from "express";
import { authMiddleware } from "../middleware/auth";
import {
  activateUser,
  registerUser,
  verifyEmail,
} from "../controllers/userController";

const userRouter = express.Router();

userRouter.post("/activate", activateUser);
userRouter.post("/register", registerUser);
userRouter.get("/verifyEmail/:token", verifyEmail);
