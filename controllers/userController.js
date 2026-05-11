import userModel from "../models/userModel.js";
import { toTitleCase } from "../utils/util.js";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";

const APP_NAME = "Construction Management System";

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await userModel.findOne({ email });
    if (!exists)
      return res.json({ success: false, message: "Incorrect email" });
    const isCorrect = await bcrypt.compare(password, user.password);
    if (!isCorrect)
      return res.json({ success: false, message: "Incorrect password" });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    return res.json({ success: true, user, token });
  } catch {
    return res.json({ success: false, message: "Error" });
  }
};
const registerUser = async (req, res) => {
  const { password } = req.body;
  try {
    const userInfo = jwt.verify(token, process.env.JWT_SECRET);
    const { firstName, lastName, email } = userInfo;
    const exists = await userModel.findOne({ email });
    if (exists)
      return res.json({ success: false, message: "User already exists" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new userModel({ ...userInfo, password });
    await user.save();
    res.json({ success: true, message: "Wait for activation" });
  } catch {
    return res.json({ success: false, message: "Error" });
  }
};

const sendVerificationLink = async (req, res) => {
  const { firstName, lastName, email } = req.body;
  const user = { firstName, lastName, email };
  const transporter = nodemailer.createTransport("SMTP", {
    service: "gmail",
    auth: {
      user: process.env.USER_EMAIL_ADDRESS,
      password: process.env.USER_EMAIL_PASSWORD,
    },
  });
  try {
    await transporter.verify();
    console.log("Server is ready to take our messages");
  } catch (err) {
    console.error("Verification failed:", err);
  }

  const mailConfiguration = {
    from: process.env.USER_EMAIL_ADDRESS,
    to: email,
    subject: "Email Verification",
    text: `Hi ${firstName.toTitleCase()} ${lastName.toTitleCase()},\nPlease follow the following link /register/${token} to finish registering to ${APP_NAME}. Thanks.`,
  };

  try {
    let exists = await userModel.findOne({ email });
    if (exists) res.json({ success: false, message: "User already exists" });

    const token = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: "10m",
    });

    transporter.sendMail(mailConfiguration, function (error, info) {
      if (error) res.json({ success: false, message: "Error" });
      res.json({ success: true, message: "Email verification sent" });
      transporter.close();
    });
  } catch {
    res.json({ success: false, message: "Error" });
  }
};

const verifyEmail = async (req, res) => {
  const token = req.params.token;
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    req.json({ success: true, user });
  } catch {
    req.body.json({ success: false, message: "Link expired" });
  }
};

const activateUser = async (req, res) => {
  const { id } = req.body;
  try {
    const user = userModel.findOne({ _id: id });
    user.activate();
    res.json({ success: true, message: "User activated" });
  } catch {
    res.json({ success: false, message: "Error" });
  }
};

export {
  verifyEmail,
  sendVerificationLink,
  registerUser,
  loginUser,
  activateUser,
};
