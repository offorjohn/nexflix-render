import jwt from "jsonwebtoken";

export const generateTokenAndSetCookie = (userId, res) => {
  // Ensure JWT_SECRET is loaded from the environment
  const JWT_SECRET = process.env.JWT_SECRET;
  const NODE_ENV = process.env.NODE_ENV || "development";
  const DATABASE_URL = process.env.DATABASE_URL || "development";

  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in the .env file.");
  }

  // Generate the token
  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "15d" });

  // Set the cookie with security options
  res.cookie("jwt-netflix", token, {
    maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days in milliseconds
    httpOnly: true, // Prevent XSS attacks by making the cookie inaccessible to JavaScript
    sameSite: "strict", // Prevent CSRF attacks
    secure: NODE_ENV !== "development", // Use secure cookies in non-development environments
  });

  return token;
};
