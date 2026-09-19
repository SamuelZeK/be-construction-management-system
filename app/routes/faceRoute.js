import express from "express";
import fileUpload from "express-fileupload";
import { createFace, checkFace } from "../controllers/faceController.js";

const faceRouter = express.Router();

faceRouter.use(fileUpload({ useTempFiles: true }));

faceRouter.post("/createFace", createFace);
faceRouter.post("/checkFace", checkFace);
