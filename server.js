import authRoutes from "/auth.route.js";

const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000 ;


app.use( "/api/v1/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
