import jwt from "jsonwebtoken";

export const authenticateJWT = (req, res, next) => {
  // Read token from cookies
  const token = req.cookies["jwt-netflix"];

  // If no token is found, return unauthorized error
  if (!token) {
    return res.status(401).json({ success: false, message: "No token provided" });
  }

  // Verify the token
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ success: false, message: "Failed to authenticate token" });
    }

    // Attach userId to req.user
    req.user = { userId: decoded.userId };
    next();  // Proceed to the next middleware or route handler
  });
};
