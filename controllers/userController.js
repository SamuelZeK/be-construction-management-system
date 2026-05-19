import userModel from "../models/userModel.js";
import projectModel from "../models/projectModel.js";
import { toTitleCase } from "../utils/util.js";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const APP_NAME = "Construction Management System";

const loginUser = async (req, res) => {
  console.log(
    "from log in\nfrom log in \n-------------------------------\nfrom log in\n-----------------------------\nfrom log in",
  );
  let response;
  const { email, password } = req.body;
  console.log("email", email, "password", password);
  let user;
  try {
    user = await userModel.findOne({ email });
    console.log("user", user);
    if (!user || !user.active) {
      response = {
        success: false,
        email: true,
        message: "Incorrect credentials",
      };
    } else {
      const isCorrect = await bcrypt.compare(password, user.password);
      if (!isCorrect) {
        response = {
          success: false,
          password: true,
          message: "Incorrect credentials",
        };
      } else {
        const token = jwt.sign(
          { id: user._id, role: user.role },
          process.env.JWT_SECRET,
        );
        response = {
          success: true,
          user: {
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
          },
          token,
        };
      }
    }
  } catch (error) {
    response = { error, success: false, message: "Error" };
  }
  console.log(response);
  res.json(response);
  console.log("password", password, user);
};

const createPassword = async (req, res) => {
  const { password } = req.body;
  try {
    const userInfo = jwt.verify(token, process.env.JWT_SECRET);
    const { firstName, lastName, email } = userInfo;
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
      expiresIn: "7d",
    });

    transporter.sendMail(mailConfiguration, function (error, info) {
      if (error) res.json({ success: false, message: "Error" });
      res.json({
        success: true,
        message: `Email verification sent to ${userModel.email}`,
      });
      transporter.close();
    });
  } catch {
    res.json({ success: false, message: "Server error" });
  }
};

const verifyEmail = async (req, res) => {
  const token = req.params.token;
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    req.json({ success: true, user, token });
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

const getUserByEmail = async (email) => {
  try {
    const user = userModel.findOne({ email });
    if (user) return user;
  } catch {}
};

const getAdmins = async (req, res) => {
  const { userId, userName } = req.body;
  let queryObject = { role: "admin" };
  if (userId) queryObject = { ...queryObject, userId };
  if (userName) queryObject = { ...queryObject, userName };
  try {
    const admin = await userModel.findOne(queryObject);
    if (!admin) throw new Error("Admin name not found in getting");
    response = { success: true, admin };
  } catch (error) {
    response = {
      success: false,
      message: "Error getting admin",
    };
  }
  // console.log(response);
  res.json(response);
};

const getContractors = async (req, res) => {
  const {
    projectId,
    projectName,
    contractorId,
    contractorEmail,
    contractorName,
  } = req.body;
  let queryObject = { role: "contractor" };
  let projectQueryObject = {};

  if (projectId)
    projectQueryObject = {
      ...projectQueryObject,
      _id: projectId,
    };
  if (projectName)
    projectQueryObject = {
      ...projectQueryObject,
      name: projectName,
    };
  queryObject = {
    ...queryObject,
    projectObjects: { $elemMatch: projectQueryObject },
  };

  if (contractorId) queryObject = { ...queryObject, _id: contractorId };
  if (contractorEmail) queryObject = { ...queryObject, email: contractorEmail };
  if (contractorName) {
    let contractorNameCleaned = contractorName.replaceAll(
      /\s+/g,
      (spaces) => " ",
    );
    const names = contractorNameCleaned.split(" ");
    let firstName;
    if (names[0]) firstName = names[0];
    let lastName;
    if (names.length > 1 && names[1]) lastName = names[1];
    if (firstName) queryObject = { ...queryObject, firstName };
    if (lastName) queryObject = { ...queryObject, lastName };
  }
  let response;
  try {
    const contractors = await userModel.aggregate([
      {
        $lookup: {
          from: "projects",
          localField: "projects",
          foreignField: "_id",
          as: "projectObject",
        },
      },
      { $match: queryObject },
    ]);
    if (!contractors)
      throw new Error(
        "Contractor name not found in getting contractors by project",
      );
    response = { success: true, contractors };
  } catch (error) {
    response = {
      success: false,
      message: "Error getting contractors by project",
    };
  }
  // console.log(response);
  res.json(response);
};

const getCrews = async (req, res) => {
  const {
    projectId,
    projectName,
    contractorId,
    contractorName,
    contractorEmail,
    crewId,
    crewName,
    crewEmail,
    userId,
    role,
  } = req.body;
  let queryObject = { role: "crew" };
  let projectQueryObject = {};
  let contractorQueryObject = {};

  if (projectId)
    projectQueryObject = {
      ...projectQueryObject,
      _id: projectId,
    };
  if (projectName || role == "contractor") {
    let projectNameQueryObjArray = [];
    if (projectName) projectNameQueryObjArray.push({ name: projectName });
    if (role == "contractor")
      projectNameQueryObjArray.push({ contractor: userId });
    projectQueryObject = {
      ...projectQueryObject,
      $and: projectNameQueryObjArray,
    };
  }
  queryObject = {
    ...queryObject,
    projectObjects: { $elemMatch: projectQueryObject },
  };

  if (contractorId)
    contractorQueryObject = {
      ...contractorQueryObject,
      _id: contractorId,
    };
  if (contractorName) {
    let contractorNameCleaned = contractorName.replaceAll(
      /\s+/g,
      (spaces) => " ",
    );
    const names = contractorNameCleaned.split(" ");
    let firstName;
    if (names[0]) firstName = names[0];
    let lastName;
    if (names.length > 1 && names[1]) lastName = names[1];
    if (firstName)
      contractorQueryObject = {
        ...contractorQueryObject,
        firstName,
      };
    if (lastName)
      contractorQueryObject = {
        ...contractorQueryObject,
        lastName,
      };
  }
  if (contractorEmail)
    contractorQueryObject = {
      ...contractorQueryObject,
      email: contractorEmail,
    };
  queryObject = {
    ...queryObject,
    contractors: { $elemMatch: contractorQueryObject },
  };

  if (crewId) queryObject = { ...queryObject, _id: crewId };
  if (crewName) {
    let crewNameCleaned = crewName.replaceAll(/\s+/g, (spaces) => " ");
    const names = crewNameCleaned.split(" ");
    let firstName;
    if (names[0]) firstName = names[0];
    let lastName;
    if (names.length > 1 && names[1]) lastName = names[1];
    if (firstName) queryObject = { ...queryObject, firstName };
    if (lastName) queryObject = { ...queryObject, lastName };
  }
  if (crewEmail) queryObject = { ...queryObject, email: crewEmail };

  let response;
  try {
    const contractors = await userModel.aggregate([
      {
        $lookup: {
          from: "projects",
          localField: "projects",
          foreignField: "_id",
          as: "projectObjects",
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "projectObjects.contractor",
          foreignField: "_id",
          as: "contractors",
        },
      },
      { $match: queryObject },
    ]);
    if (!project)
      throw new Error("Project name not found in getting crews by project");
    response = { success: true, crews: project.crews };
  } catch (error) {
    response = { success: false, message: "Error getting crews by project" };
  }
  // console.log(response);
  res.json(response);
};

export {
  verifyEmail,
  sendVerificationLink,
  createPassword,
  loginUser,
  activateUser,
  getUserByEmail,
  getCrews,
  getContractors,
};
