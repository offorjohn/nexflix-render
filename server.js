const express = require("express");
const authRoutes = require("./auth.route.js"); // Adjust the path as needed

const app = express();

const dotenv = require

const PORT = process.env.PORT || 3000;

console.log("port_mongo:", process.env.PORT);

// Use the authRoutes for the /api/v1/auth path
app.use("/api/v1/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
