import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export default connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;
  try {
    await mongoose.connect(mongoURI);
    console.log("Connected to database.");
  } catch (e) {
    console.log(e);
  }
};
