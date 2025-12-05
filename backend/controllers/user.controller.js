import Notification from "../models/notification.model.js";
import Post from "../models/post.model.js";
import User from "../models/user.model.js";
import mongoose from "mongoose";
import cloudinary from "cloudinary";

//get profile
const getProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const userPosts = await Post.find({ username }).sort({ createdAt: -1 });
    const userObj = user.toObject();
    userObj.posts = userPosts;
    console.log(user);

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
    const currentUser = await User.findById(userId).select("following");

    const suggestedUsers = await User.aggregate([{ $sample: { size: 20 } }, { $match: { _id: { $nin: [...currentUser.following, userId] } } }, { $sample: { size: 5 } }, { $project: { username: 1, fullname: 1, followers: 1, profileImg: 1 } }]);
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
    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ message: "No account found" });
    }

    const { username, fullname, email, currentPassword, newPassword, profileImg, coverImg, bio, link } = req.body;

    const isAlreadyExists = (await User.findOne({ username })) || (await User.findOne({ email }));
    if (isAlreadyExists) {
      return res.status(409).json({ error: "Username or email already exists" });
    } else if (password.length < 8) {
      return res.status(400).json({ error: "Password must be at least 8 characters long" });
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format" });
      }
    }

    const hashedPass = await bcrypt.hash(newPassword, 10);

    if (profileImg) {
      if (user.profileImg) {
        await cloudinary.uploader.destroy(user.profileImg.split("/").pop().split(".")[0]);
      }
      const res = await cloudinary.uploader.upload(profileImg);
      profileImg = res.secure_url;
    }
    if (coverImg) {
      if (user.coverImg) {
        await cloudinary.uploader.destroy(user.coverImg.split("/").pop().split(".")[0]);
      }
      const res = await cloudinary.uploader.upload(coverImg);
      coverImg = res.secure_url;
    }

    user = {
      username: username || user.name,
      fullname: fullname || user.fullname,
      email,
      password: hashedPass,
    };
    await user.save();

    res.status(200).json({ message: "Profile updated successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Error updating profile" });
  }
};

export { getProfile, followUnfollowUser, getSuggestedUsers, updateProfile };
