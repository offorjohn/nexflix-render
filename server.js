const express = require("express");
const dotenv = require("dotenv");
const { MongoClient } = require("mongodb"); // Import MongoDB native driver
const authRoutes = require("./auth.route.js"); // Adjust path as necessary

dotenv.config(); // Load .env file variables

const app = express();

// Fetch environment variables
const PORT = process.env.PORT || 3000; // Default to 3000 if PORT is not set
const DATABASE_URL = process.env.DATABASE_URL || "mongodb+srv://your_default_url"; // Your MongoDB URL from .env

// Connect to MongoDB using MongoClient (native driver)
MongoClient.connect(DATABASE_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then((client) => {
    console.log("Successfully connected to MongoDB");

    // You can now access the database client
    const db = client.db(); // Get the database instance

    // Use authRoutes for the /api/v1/auth path
    app.use("/api/v1/auth", authRoutes);

    // Start server
    app.listen(PORT, () => {
      console.log(`Server started at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err.message);
  });
