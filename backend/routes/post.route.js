import express from "express";
import { createPost, getPosts, deletePost } from "../controllers/post.controller.js";
import protectRoute from "../middleware/protectRoute.js";

const postRoutes = express.Router({ mergeParams: true });

postRoutes.post("/create", protectRoute, createPost);
postRoutes.delete("/delete/:postId", protectRoute, deletePost);

export default postRoutes;
