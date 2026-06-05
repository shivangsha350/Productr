import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import fs from "fs";
import path from "path";

import contactRoutes from "./routes/contactRoutes.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

// Create uploads folder if it doesn't exist
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads", { recursive: true });
}

console.log("ENV URL:", process.env.MONGODB_URL);

const app = express();

// CORS
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://productr-gamma.vercel.app",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());

// Static uploads folder
app.use("/uploads", express.static(path.resolve("uploads")));

// Routes
app.use("/api/products", productRoutes);
app.use("/api/user", contactRoutes);

const PORT = process.env.PORT || 8000;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

// MongoDB Connection
const connectDb = async () => {
  try {
    if (!process.env.MONGODB_URL) {
      throw new Error("MONGODB_URL environment variable is missing!");
    }

    await mongoose.connect(process.env.MONGODB_URL);

    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error.message);
  }
};

connectDb();