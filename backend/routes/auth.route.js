import express from "express";
import { signup, sendVerifyEmail, verifyEmail, verifyClient, login, logout, getMe } from "../controllers/auth.controller.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/signup/send-verify-email", sendVerifyEmail);
router.get("/signup/:username/verify-email/:tokenString", verifyEmail);
router.get("/signup/verify/:userId", verifyClient);
router.post("/login", login);
router.post("/logout", logout);
router.get("/user", protectRoute, getMe);

export default router;
