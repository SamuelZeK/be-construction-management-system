import express from "express";
import {
  getProjects,
  createProject,
  addCrewsToProject,
} from "../controllers/projectController.js";
import { rbacMiddleware } from "../middleware/rbacMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const projectRouter = express.Router();

projectRouter.get(
  "/projects",
  authMiddleware,
  rbacMiddleware("projects", "view"),
  getProjects,
);

export default projectRouter;
