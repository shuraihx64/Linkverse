import express from "express";
import protectRoute from "../middleware/protectRoute.js";
import { getProfile, followUnfollowUser, getSuggestedUsers, updateProfile } from "../controllers/user.controller.js";
import postRoute from "./post.route.js";

const userRoutes = express.Router();

userRoutes.get("/:username", protectRoute, getProfile);
userRoutes.post("/follow/:username", protectRoute, followUnfollowUser);
userRoutes.get("/suggested", protectRoute, getSuggestedUsers);
userRoutes.patch("/:username/update-profile", protectRoute, updateProfile);
userRoutes.use("/:username/posts", protectRoute, postRoute);

export default userRoutes;
