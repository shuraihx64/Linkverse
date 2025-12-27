import Notification from "../models/notification.model.js";
import Post from "../models/post.model.js";
import User from "../models/user.model.js";
import mongoose from "mongoose";
import cloudinary from "cloudinary";
import bcrypt from "bcryptjs";

//get profile
const getProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const userPosts = await Post.find({ userId: req.user._id }).sort({ createdAt: -1 }).populate("userId", "username").populate("comments.userId", "username profileImg");
    const userObj = user.toObject();
    userObj.posts = userPosts;
    res.status(200).json(userObj);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

//follow or unfollow user
const followUnfollowUser = async (req, res) => {
  try {
    const userToToggle = await User.findOne({ username: req.params.username });
    if (!userToToggle) {
      return res.status(404).json({ error: "User not found" });
    }
    const currentUser = await User.findById(req.user._id);
    if (userToToggle._id.equals(currentUser._id)) {
      return res.status(409).json({ error: "Can't follow or unfollow your account" });
    } else if (currentUser.following.includes(userToToggle._id)) {
      currentUser.following.pull(userToToggle._id);
      userToToggle.followers.pull(currentUser._id);
      await currentUser.save();
      await userToToggle.save();
      return res.status(200).json({ message: "Unfollowed" });
    }
    currentUser.following.push(userToToggle._id);
    userToToggle.followers.push(currentUser._id);
    await currentUser.save();
    await userToToggle.save();
    await Notification.create({
      from: currentUser._id,
      to: userToToggle._id,
      type: "follow",
    });
    res.status(200).json({ message: "Following" });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
};

// get suggested users
const getSuggestedUsers = async (req, res) => {
  try {
    const userId = req.user._id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });
    const currentUser = await User.findById(userId).select("following");
    if (!currentUser) return res.status(404).json({ error: "Account not found" });
    const suggestedUsers = await User.aggregate([{ $sample: { size: 20 } }, { $match: { _id: { $nin: [...currentUser.following, userId] } } }, { $sample: { size: 5 } }, { $project: { username: 1, fullname: 1, followers: 1, profileImg: 1 } }]);
    if (!suggestedUsers) return res.status(200).json({ message: "No suggested accounts available" });
    res.status(200).json(suggestedUsers);
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Error getting suggested accounts" });
  }
};

// update profile
const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });
    const user = await User.findById(userId).select("+password");
    if (!user) return res.status(400).json({ error: "Account not found" });
    const { username, fullname, email, currentPassword, newPassword, confirmNewPassword, bio, link } = req.body;
    const profileImg = req?.files?.profileImg?.[0];
    const coverImg = req?.files?.coverImg?.[0];
    if (username) {
      if (await User.findOne({ username })) return res.status(409).json({ error: "Username already exists" });
      user.username = username;
    }
    if (newPassword) {
      const isOldpasswordCorrect = await bcrypt.compare(currentPassword, user.password);
      if (!isOldpasswordCorrect) return res.status(401).json({ error: "Current Password doesn't match" });
      if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(newPassword)) return res.status(400).json({ error: "Password must be at least 8 characters long and contain both letters and numbers" });
      if (!(newPassword === confirmNewPassword)) res.status(401).json({ error: "New Password doesn't match" });
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      user.password = hashedPassword;
    }
    if (profileImg) {
      if (user.profileImg) await cloudinary.uploader.destroy(user?.profileImg?.split("/")?.pop()?.split(".")?.[0]);
      const b64 = Buffer.from(profileImg.buffer).toString("base64");
      const dataURI = "data:" + profileImg.mimetype + ";base64," + b64;
      const cldRes = await cloudinary.uploader.upload(dataURI, {
        folder: "Profile_Images",
        resource_type: "auto",
        transformation: [{ quality: "auto:eco", fetch_format: "auto" }],
      });
      user.profileImg = cldRes.secure_url;
    }
    if (coverImg) {
      if (user.coverImg) await cloudinary.uploader.destroy(user?.coverImg?.split("/")?.pop()?.split(".")?.[0]);
      const b64 = Buffer.from(coverImg.buffer).toString("base64");
      const dataURI = "data:" + coverImg.mimetype + ";base64," + b64;
      const cldRes = await cloudinary.uploader.upload(dataURI, {
        folder: "Cover_Images",
        resource_type: "auto",
        transformation: [{ quality: "auto:eco", fetch_format: "auto" }],
      });
      user.coverImg = cldRes.secure_url;
    }
    user.fullname = fullname || user.fullname;
    user.bio = bio || user.bio;
    user.link = link || user.link;
    await user.save();
    res.status(201).json({ message: "Profile updated successfully" });
  } catch (error) {
    console.log("Error updating profile:", error);
    res.status(500).json({ error: "Error updating profile" });
  }
};

export { getProfile, followUnfollowUser, getSuggestedUsers, updateProfile };
