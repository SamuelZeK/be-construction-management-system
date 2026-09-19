import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  type: {
    type: String,
    enum: ["transportation", "nonTransportation"],
    required: true,
  },
  author: { type: mongoose.SchemaTypes.ObjectId, ref: "User", required: true },
  assignee: [{ type: mongoose.SchemaTypes.ObjectId, ref: "User" }],
  location: { type: { latitude: Number, longitude: Number } },
  route: { type: mongoose.SchemaTypes.ObjectId },
});

taskSchema.pre("validate", function (next) {
  if (!this.assignee.length)
    return next(new Error("A task should have at least one assignee"));
  if (
    (this.location !== undefined && this.route !== undefined) ||
    (this.location === undefined && this.route === undefined)
  )
    return next(
      new Error(
        "One and only one field of route and location must be populated",
      ),
    );
  if (this.type == "transportation" && this.route == undefined)
    return next(
      new Error(
        "type transportation tasks should have their location field set not route",
      ),
    );
  if (this.type == "transportation" && this.route == undefined)
    return next(
      new Error(
        "type nonTransportation tasks should have their route field set not location",
      ),
    );
  next();
});

const taskModel = mongoose.models.Task || mongoose.model("Task", taskSchema);

export default taskModel;
