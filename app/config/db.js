import mongoose from "mongoose";
import dotenv from "dotenv";

const connectToDB = async (urlVar = "MONGO_URL") => {
  const mongoURI = process.env[urlVar];
  console.log("mongo uri", mongoURI);
  try {
    await mongoose.connect(mongoURI);
    console.log("Connected to database.");
  } catch (e) {
    console.log(e);
  }
};

export default connectToDB;
