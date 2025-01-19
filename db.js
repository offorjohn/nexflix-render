const mongoose = require("mongoose");

// Accessing environment variables directlconst DATABASE_URL = process.env.DATABASE_URL; // Access your MongoDB
const connectDB = async () => {
	try {
		const conn = await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
		console.log("MongoDB connected: " + conn.connection.host);
	} catch (error) {
		console.error("Error connecting to MongoDB: " + error.message);
		process.exit(1); // Exit with error code 1
	}
};

module.exports = connectDB;
