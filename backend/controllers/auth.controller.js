import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";
import sendEmail from "../utils/sendMail.js";
import Token from "../models/verifyToken.model.js";
import jwt from "jsonwebtoken";
import Post from "../models/post.model.js";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//signup
const signup = async (req, res) => {
  try {
    const { username, fullname, email, password } = req.body;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email format" });
    }
    if (await User.findOne({ username })) {
      return res.status(400).json({ error: "Username already exists" });
    }
    if (await User.findOne({ email })) {
      return res.status(400).json({ error: "Email already exists. Click the login link below" });
    }
    if (password.length < 8) {
      return res.status(409).json({ error: "Password must be at least 8 characters long" });
    }
    const hashedPass = await bcrypt.hash(password, 10);
    const newUser = await User.create({ username, fullname, email, password: hashedPass, verifyBefore: new Date(Date.now() + 60 * 60 * 1000) });
    if (!newUser) {
      return res.status(400).json({ error: "Unable to create your account. Please try again" });
    }
    res.status(200).json({ userId: newUser._id, username, fullname, email });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

//login
const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username }).select("+password");
    if (!user) {
      return res.status(400).json({ error: "Account not found. Try creating an account" });
    } else {
      const isPassCorrect = await bcrypt.compare(password, user.password || "");
      if (!isPassCorrect) {
        return res.status(401).json({ error: "Incorrect Password" });
      }
    }
    const postsToShow = await Post.find({ userId: { $ne: user._id } })
      .sort({ createdAt: -1 })
      .populate("userId", "username profileImg");
    generateToken(user._id, res);
    res.status(200).json({ userId: user._id, username, fullname: user.fullname, email: user.email, postsToShow });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Error logging in" });
  }
};

//logout
const logout = async (req, res) => {
  try {
    const r = res.clearCookie("auth", {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV !== "development",
    });
    console.log(r.finished);

    res.status(200).json({ message: "Logged out" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Error logging out" });
  }
};

//getme
const getMe = async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.user._id });
    if (!user) return res.status(401).json({ error: "Accound not found" });
    const postsToShow = await Post.find({ userId: { $ne: user._id } })
      .sort({ createdAt: -1 })
      .populate("userId", "username profileImg")
      .populate("comments.userId", "username profileImg");
    res.status(200).json({ userId: user._id, username: user.username, fullname: user.fullname, email: user.email, postsToShow, following: user.following, profileImg: user.profileImg });
  } catch (error) {
    console.log(error.message);
    res.status(400).json({ message: "Error finding your account" });
  }
};

//send email
const sendVerifyEmail = async (req, res) => {
  try {
    console.log(req.body.email);
    if (!emailRegex.test(req.body.email)) {
      return res.status(500).json("Internal server error");
    }
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(404).json("Account not found");
    }
    const isTokenFound = await Token.findOne({ userId: user._id });
    if (isTokenFound) {
      return res.status(400).json({ error: "Verification email has already been sent" });
    }
    const tokenString = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: 3600 });
    const url = `https://linkverse-5bom.onrender.com/auth/signup/${user.username}/verify-email/${tokenString}`;
    const subject = "Verify your email - Linkverse";
    const body = `
      <h5>Please click the button below to verify your email.</h5>
      <a href=${url}><button>Verify email</button></a>
    `;
    const isEmailSent = await sendEmail(user.email, subject, body);
    console.log("Is Email sent:", isEmailSent);
    if (!isEmailSent) return res.status(500).json({ error: "Failed to send verification email" });
    const newToken = await Token.create({ userId: user._id, tokenString });
    if (!newToken) {
      return res.status(500).json({ error: "Unable to send verification email" });
    }
    res.status(200).json({ message: "Email sent" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// verify email
const verifyEmail = async (req, res) => {
  try {
    const username = req.params.username;
    const tokenString = req.params.tokenString;
    const user = await User.findOne({ username });
    if (!user || user.isVerified) return res.status(404).json({ error: "Token expired" });
    const validToken = await Token.findOne({ userId: user._id, tokenString });
    if (!validToken) return res.status(404).json({ error: "Invalid token" });
    await user.updateOne({ isVerified: true, $unset: { verifyBefore: "" } });
    await validToken.deleteOne();
    console.log("Email verification is successful for", username);
    res.status(200).json({ message: "Email verification successful" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Error while verifying your account" });
  }
};

//verify client
const verifyClient = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (user.isVerified) {
      generateToken(user._id, res);
      return res.status(200).json({ verified: true });
    }
    res.status(401).json({ error: "Unauthorized" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export { signup, sendVerifyEmail, verifyEmail, verifyClient, login, logout, getMe };
