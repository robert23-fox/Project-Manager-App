import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  console.log("[MongoDB] starting connecting....");

  const url = process.env.MONGODB_URL;

  if (!url) {
    throw new Error("MONGODB_URL is missing. Check your .env.local file");
  }

  if (mongoose.connection.readyState === 1) {
    console.log("[MongoDB] Already connected.");
    return;
  }

  try {
    await mongoose.connect(url);
    console.log("[MongoDB] connected successfully!");
  } catch (error) {
    console.error("[MongoDB] Connection failed:", error);
    throw error;
  }
}

export default connectDB;
