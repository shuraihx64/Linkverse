import express from "express";
import { signup, sendVerifyEmail, verifyEmail, verifyClient, login, logout, getMe } from "../controllers/auth.controller.js";
import protectRoute from "../middleware/protectRoute.js";

const authRoutes = express.Router();

authRoutes.post("/signup", signup);
authRoutes.post("/signup/send-verify-email", sendVerifyEmail);
authRoutes.get("/signup/:username/verify-email/:tokenString", verifyEmail);
authRoutes.get("/signup/verify/:userId", verifyClient);
authRoutes.post("/login", login);
authRoutes.post("/logout", logout);
authRoutes.get("/user", protectRoute, getMe);

export default authRoutes;
