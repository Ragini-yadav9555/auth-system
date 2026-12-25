import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
async function connectDB() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URL || "mongodb://localhost:27017/auth",
    );
    console.log("Database Connected Successfully...");
  } catch (err) {
    console.log(`ERROR : `, err.message);
  }
}

export default connectDB;
