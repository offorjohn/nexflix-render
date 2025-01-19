// db.js
const mongoose = require("mongoose");

// Accessing environment variables directly
const DATABASE_URL = process.env.DATABASE_URL;

const db = async () => {
  try {
    const conn = await mongoose.connect(DATABASE_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("MongoDB connected: " + conn.connection.host);
  } catch (error) {
    console.error("Error connecting to MongoDB: " + error.message);
    process.exit(1); // Exit with error code 1
  }
};

module.exports = db; // Correct export
