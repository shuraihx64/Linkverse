import { v2 as cloudinary } from "cloudinary";
import Post from "../models/post.model.js";
import streamifier from "streamifier";

const createPost = async (req, res) => {
  try {
    const username = req.user.username;
    if (!username) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const { postText } = req.body;
    const postMedia = req.file;
    if (!postText && !postMedia) return res.status(400).json({ error: "Text or media is required" });

    let cldRes;
    if (postMedia) {
      const b64 = Buffer.from(postMedia.buffer).toString("base64");
      const dataURI = "data:" + req.file.mimetype + ";base64," + b64;
      cldRes = await cloudinary.uploader.upload(dataURI, {
        folder: "Post_Images",
        resource_type: "auto",
        transformation: [{ quality: "auto:eco", fetch_format: "auto" }],
      });
    }

    const newPost = await Post.create({ userId: req.user._id, username, text: postText || "", img: cldRes.secure_url || "" });
    if (!newPost) return res.status(500).json({ error: "Unable to create post in server" });
    res.status(201).json({ message: "Posted" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const deletePost = async (req, res) => {
  try {
    const _id = req.user._id;
    if (!_id) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const postId = req.params.postId;
    console.log(postId);

    if (!postId) return res.status(404).json({ error: "Post not found in server" });
    const deletedPost = await Post.findByIdAndDelete(postId);
    if (!deletedPost) return res.status(404).json({ error: "Post not found in server" });
    res.status(200).json({ message: "Post deleted" });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getPosts = async (req, res) => {
  // try {
  //   const posts = await Post.find({ userId: { $ne: _id } });
  //   if (!posts) return;
  //   return posts;
  // } catch (error) {
  //   console.log(error);
  //   return;
  // }
};

export { createPost, getPosts, deletePost };
