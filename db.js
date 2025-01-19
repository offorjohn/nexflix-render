import mongoose from "mongoose";
import { ENV_VARS } from "./envVars.js";  // Assuming you are using envVars.js for configuration

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(ENV_VARS.DATABASE_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected: " + conn.connection.host);
  } catch (error) {
    console.error("Error connecting to MongoDB: " + error.message);
    process.exit(1); // Exit with error code 1 if connection fails
  }
};
