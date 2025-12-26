import express from "express";
import { createPost, getPosts, deletePost, likeUnlikePost, getComments, addComment } from "../controllers/post.controller.js";
import protectRoute from "../middleware/protectRoute.js";

const postRoutes = express.Router({ mergeParams: true });

postRoutes.post("/create", protectRoute, createPost);
postRoutes.delete("/delete/:postId", protectRoute, deletePost);
postRoutes.post("/like/:postId", protectRoute, likeUnlikePost);
postRoutes.get("/comment/:postId", protectRoute, getComments);
postRoutes.post("/comment/:postId", protectRoute, addComment);

export default postRoutes;
