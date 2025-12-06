import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const protectRoute = async (req, res, next) => {
  try {
    const token = req.signedCookies.auth;
    if (!token) {
      return res.status(401).json({ error: "Unauthorized: no token provided" });
      // return res.redirect("http://localhost:5173/auth/login");
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({ _id: decodedToken.userId });
    if (!user) {
      return res.status(404).json({ error: "Account not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log(`Error in protectRoute middleware: ${error.message}`);
    res.status(500).json({ error: "Error finding user" });
  }
};

export default protectRoute;
