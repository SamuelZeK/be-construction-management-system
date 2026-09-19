import mongoose from "mongoose";

const faceSchema = new mongoose.Schema({
  user: {
    type: mongoose.SchemaTypes.ObjectId,
    ref: User,
    required: true,
  },
  descriptions: {
    type: Array,
    required: true,
  },
});

const faceModel = mongoose.models.Face || mongoose.model("Face", faceSchema);

export default faceModel;
