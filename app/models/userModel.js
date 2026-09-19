import mongoose from "mongoose";
import { toTitleCase } from "../utils/util.js";

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    lowercase: true,
    required: true,
    unique: true,
    set: stripDots,
    // get: function (v) {
    //   return v;
    // },
    validate: {
      validator: (v) =>
        /^(([^()<>@,;:[\\"\].]+(\.[^()<>@,;:[\\"\].]+)*)|("([^\t\n\r @\\]|(\\[^\n\r]))+"))@([0-9a-zA-Z]+(-[0-9a-zA-Z]+)*\.)+[a-zA-Z]{2,}$/u.test(
          v,
        ),
      message: (props) => `${props.value} is not a valid email`,
    },
  },
  firstName: { type: String, lowercase: true, required: true, minLength: 1 },
  lastName: {
    type: String,
    lowercase: true,
    required: true,
    minLength: 1,
  },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["crew", "contractor", "admin", "superadmin"],
    required: true,
  },
  projects: {
    type: [{ type: mongoose.SchemaTypes.ObjectId, ref: "Project" }],
    default: [],
  },
  active: { type: Boolean, default: false },
  new: { type: Boolean, default: true },
  createdAt: { type: Date, required: true, default: () => Date.now() },
});

userSchema.statics.findByEmail = function (email) {
  return this.find({ email: email });
};

userSchema.query.byEmail = function (email) {
  return this.find({ email: email });
};

userSchema.methods.activate = function () {
  this.active = true;
};
userSchema.methods.deactivate = function () {
  this.active = false;
};

userSchema.virtual("name").get(function () {
  return toTitleCase(`${this.firstName} ${this.lastName}`);
});

function stripDots(email) {
  let [local, domain] = email.split("@");
  let dotlessLocal = local.replace(".", "");
  return dotlessLocal + "@" + domain;
}

const userModel = mongoose.models.User || mongoose.model("User", userSchema);

export default userModel;
