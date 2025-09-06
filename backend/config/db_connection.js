import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    // already connected
    return;
  }

  try {
    await mongoose.connect(process.env.MONGOOSE_URI);
    console.log("MongoDB Connected successfully");
  } catch (err) {
    console.error("MongoDB not connected", err);
    process.exit(1);
  }
};

export default connectDB;