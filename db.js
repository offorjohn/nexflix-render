import mongoose from "mongoose";

// Connect to MongoDB
export const connectDB = async () => {
  const DATABASE_URL = process.env.DATABASE_URL; // Get the DATABASE_URL from environment variable

  if (!DATABASE_URL) {
    console.error("MongoDB connection URL is not defined in .env file.");
    process.exit(1); // Exit if the DATABASE_URL is not set
  }

  try {
    const conn = await mongoose.connect(DATABASE_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected: " + conn.connection.host);
  } catch (error) {
    console.error("Error connecting to MongoDB: " + error.message);
    process.exit(1); // Exit if the connection fails
  }
};
