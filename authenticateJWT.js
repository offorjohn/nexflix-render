export const authenticateJWT = async (req, res, next) => {
  try {
    // No token check, just proceed to the next middleware or route handler
    req.user = { id: "jon" }; // You can optionally set a default user, or skip attaching anything.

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
