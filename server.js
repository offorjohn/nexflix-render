import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./auth.route.js"; // Adjust path as necessary

import {connectDB} from "./db.js";
dotenv.config(); // Load .env file variables

const app = express();

// Fetch environment variables
const PORT = process.env.PORT || 3000; // Default to 3000 if PORT is not set
const DATABASE_URL = process.env.DATABASE_URL

// Middleware
app.use(cors({ 
  origin: "https://sprinkle-ionian-sodalite.glitch.me/", // Replace with your frontend domain
  credentials: true, // Allow cookies to be sent
}));


app.use(cors); // Enable CORS for the whole application




app.use(express.json()); // will allow us to parse req.body


// Use authRoutes for the /api/v1/auth path
app.use("/api/v1/auth", authRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
  connectDB();
});
