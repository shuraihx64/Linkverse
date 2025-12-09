import express from "express";
import { createPost, getPosts, deletePost } from "../controllers/post.controller.js";
import protectRoute from "../middleware/protectRoute.js";

const postRoute = express.Router({ mergeParams: true });

postRoute.post("/create", protectRoute, createPost);
postRoute.delete("/delete/:postId", protectRoute, deletePost);

export default postRoute;
