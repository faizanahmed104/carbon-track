const jwt = require("jsonwebtoken");
const UserModel = require("../models/userModel");

// Middleware for user authentication
const authenticateUser = async (req, res, next) => {
  try {
    // Get the token from the Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({
          error: "Access Denied: No Token Provided",
          authentication: false,
        });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const tokenValidate = await UserModel.findOne({ token });
    // Verify the token
    if (!decoded || !tokenValidate) {
      return res
        .status(401)
        .json({ error: "Access Denied: Invalid Token", authentication: false });
    }
    req.user = decoded; // Attach decoded user information to the request object
    next(); // Proceed to the next middleware or route handler
  } catch (error) {
    return res.status(401).json({ error: "Access Denied: Invalid Token" });
  }
};

module.exports = authenticateUser;
