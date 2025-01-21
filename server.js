import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./auth.route.js"; // Adjust path as necessary

import movieRoutes from "./movie.route.js"; // Adjust path as necessary

import tvRoutes from "./tv.route.js"; // Adjust path as necessary
import {protectRoute} from "./protectRoute.js";
import searchRoutes from "./search.route.js"; // Adjust path as necessary



import {connectDB} from "./db.js";
dotenv.config(); // Load .env file variables

const app = express();

// Fetch environment variables
const PORT = process.env.PORT || 3000; // Default to 3000 if PORT is not set
const DATABASE_URL = process.env.DATABASE_URL



// CORS configuration
const corsOptions = {

  origin: "*",  // Allow all origins (for development purposes)", // Replace with your frontend domain or localhost for dev
  credentials: true, // Allow cookies to be sent with requests
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allow only specific HTTP methods
};

app.use(cors(corsOptions)); // Enable CORS for the whole application
app.use(cookieParser());
 




app.use(express.json()); // will allow us to parse req.body


// Use authRoutes for the /api/v1/auth path
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/movie", protectRoute, movieRoutes);
app.use("/api/v1/tv", protectRoute, tvRoutes);
app.use("/api/v1/search", searchRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
  connectDB();
});
