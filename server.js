import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./auth.route.js"; // Adjust path as necessary
import { connectDB } from "./db.js";

// Initialize dotenv to load environment variables
dotenv.config();

const app = express();

// Fetch environment variables
const PORT = process.env.PORT || 3000; // Default to 3000 if PORT is not set
const DATABASE_URL = process.env.DATABASE_URL; // MongoDB URL from .env

// Ensure DATABASE_URL is available
if (!DATABASE_URL) {
  console.error("DATABASE_URL is not defined in .env file");
  process.exit(1); // Exit if DATABASE_URL is not set
}

// Use authRoutes for the /api/v1/auth path
app.use("/api/v1/auth", authRoutes);

// Start server and connect to MongoDB
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
  connectDB(); // Connect to MongoDB
});
