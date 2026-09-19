import mongoose from "mongoose";
import taskModel from "./taskModel.js";
// import { userSchema } from "./userModel.js";

const projectSchema = new mongoose.Schema({
  name: { type: String, unique: true, required: true },
  contractor: {
    type: mongoose.SchemaTypes.ObjectId,
    ref: "User",
  },
  location: {
    type: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
    },
    required: true,
  },
  crews: {
    type: [
      {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "User",
      },
    ],

    default: [],
  },
  tasks: {
    type: [
      {
        type: mongoose.SchemaTypes.ObjectId,
        ref: "Task",
      },
    ],
    default: [],
  },
});

const projectModel =
  mongoose.models.Project || mongoose.model("Project", projectSchema);

export default projectModel;
