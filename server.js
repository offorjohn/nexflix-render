import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

import {ENV_VARS} from 
import authRoutes from "./auth.route.js"; // Adjust path as necessary
import {connectDB} from "./db.js";

const app = express();

// Fetch environment variables
const PORT = ENV_VARS.PORT;
// Use authRoutes for the /api/v1/auth path
app.use("/api/v1/auth", authRoutes);

// Start server
app.listen(PORT, () => {
  
  console.log(`Server started at http://localhost:${PORT}`);
  connectDB();
});
