import mongoose from "mongoose";

const instructionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  author: { type: mongoose.SchemaTypes.ObjectId, ref: "User", required: true },
  audience: [{ type: mongoose.SchematTypes.ObjectId, ref: "User" }],
  path: { type: mongoose.SchemaTypes.ObjectId },
});
