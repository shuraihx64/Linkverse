import express from "express";
import protectRoute from "../middleware/protectRoute.js";
import { getProfile, followUnfollowUser, getSuggestedUsers, updateProfile } from "../controllers/user.controller.js";
import postRoute from "./post.route.js";

const router = express.Router();

router.get("/:username", protectRoute, getProfile);
router.post("/follow/:username", protectRoute, followUnfollowUser);
router.get("/suggested", protectRoute, getSuggestedUsers);
router.patch("/:username/update-profile", protectRoute, updateProfile);
router.use("/:username/posts", protectRoute, postRoute);

export default router;
