import mongoose from "mongoose";

const instructionSchema = new mongoose.Schema({
  description: { type: String, required: true },
  instructionType: {
    type: String,
    enum: ["regular", "delivery", "upload"],
    required: true,
  },
  task,
});
