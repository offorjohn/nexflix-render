const express = require("express");
const dotenv = require("dotenv");

dotenv.config(); // Load .env file variables

const authRoutes = require("./auth.route.js"); // Adjust path as necessary

const app = express();

const db = require("./db.js"); // Import db.js (adjust path if needed)



// Fetch environment variables
const PORT = process.env.PORT || 3000; // Default to 3000 if PORT is not set
const DATABASE_URL = process.env.DATABASE_URL; // Access your MongoDB connection string

console.log("Database URL:", DATABASE_URL); // Log your MongoDB connection string (for debugging)


// Use authRoutes for the /api/v1/auth path
app.use("/api/v1/auth", authRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
 db(); // Calling the function from db.js to connect to MongoDB

});
