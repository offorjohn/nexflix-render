import jwt from "jsonwebtoken";
import { User } from "./user.model.js";  // Ensure you import the User model

export const authenticateJWT = async (req, res, next) => {
  try {
    // Read token from cookies
    const token = req.cookies["jwt-netflix"];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - No Token Provided",
      });
    }

    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized - Invalid Token",
      });
    }

    // Find user by ID
    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Attach the user object to the request
    req.user = user;

    // Proceed to the next middleware or route handler
    next();
  } catch (error) {
    console.log("Error in authenticateJWT middleware: ", error.message);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
