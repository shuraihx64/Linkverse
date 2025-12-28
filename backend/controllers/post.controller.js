import { v2 as cloudinary } from "cloudinary";
import Post from "../models/post.model.js";
import streamifier from "streamifier";
import Notification from "../models/notification.model.js";

const createPost = async (req, res) => {
  try {
    const _id = req.user._id;
    if (!_id) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const { postText } = req.body;
    const postMedia = req.files.postMedia?.[0] || null;
    if (!postText && !postMedia) return res.status(400).json({ error: "Text or media is required" });

    let cldRes;
    if (postMedia) {
      const b64 = Buffer.from(postMedia.buffer).toString("base64");
      const dataURI = "data:" + postMedia.mimetype + ";base64," + b64;
      cldRes = await cloudinary.uploader.upload(dataURI, {
        folder: "Post_Images",
        resource_type: "auto",
        transformation: [{ quality: "auto:eco", fetch_format: "auto" }],
      });
    }

    const newPost = await Post.create({ userId: _id, text: postText || "", img: cldRes?.secure_url || "" });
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
    if (!_id) return res.status(401).json({ error: "Unauthorized" });
    const postId = req.params.postId;
    if (!postId) return res.status(404).json({ error: "Post not found in server" });
    const deletedPost = await Post.findByIdAndDelete(postId);
    if (!deletedPost) return res.status(404).json({ error: "Post not found in server" });
    res.status(200).json({ message: "Post deleted" });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const likeUnlikePost = async (req, res) => {
  try {
    const _id = req.user._id;
    if (!_id) return res.status(401).json({ error: "Unauthorized" });
    const postId = req.params.postId;
    if (!postId) return res.status(404).json({ error: "Post not found in server" });
    const post = await Post.findById(postId);
    if (post) {
      if (post.likes?.includes(_id)) {
        post.likes.pull(_id);
        await post.save();
        await Notification.deleteOne({ postId });
        return res.status(200).json({ message: "Disliked" });
      } else {
        post.likes.push(_id);
        await post.save();
        if (_id.toString() !== post.userId.toString()) await Notification.create({ from: _id, to: post.userId, postId, type: "like" });
        return res.status(200).json({ message: "Liked" });
      }
    }
    return res.status(404).json({ error: "Post not found in server" });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getComments = async (req, res) => {
  try {
    const _id = req.user._id;
    if (!_id) return res.status(401).json({ error: "Unauthorized" });
    const postId = req.params.postId;
    if (!postId) return res.status(404).json({ error: "Invalid Post ID" });
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found in server" });
    }
    res.status(200).json({ message: post.comments });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const addComment = async (req, res) => {
  try {
    const _id = req.user._id;
    if (!_id) return res.status(401).json({ error: "Unauthorized" });
    const postId = req.params.postId;
    if (!postId) return res.status(404).json({ error: "Invalid Post ID" });
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found in server" });
    }
    post?.comments?.unshift({ userId: req.body?.userId, text: req.body?.commentText?.trim() });
    await post.save();
    if (_id.toString() !== post.userId.toString()) await Notification.create({ from: _id, to: post.userId, postId, type: "comment" });
    res.status(200).json({ message: "Commented" });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export { createPost, deletePost, likeUnlikePost, getComments, addComment };
