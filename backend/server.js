import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";
import notificationRoutes from "./routes/notification.route.js";
import connectDB from "./db/connectDB.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { v2 as cloudinary } from "cloudinary";
import upload from "./utils/multer.js";
import errorHandler from "./utils/errorHandler.js";
import morgan from "morgan";
import logFile from "./utils/morgan.js";

const app = express();
dotenv.config({ debug: false, path: "../.env" });
const PORT = process.env.PORT;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

app.use(morgan("combined", { stream: logFile }));
app.use(cors({ credentials: true, origin: process.env.NODE_ENV === "production" ? true : "http://localhost:5173" }));
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRoutes);
app.use("/user", upload.fields([{ name: "postMedia" }, { name: "profileImg" }, { name: "coverImg" }]), userRoutes);
app.use("/notifications", notificationRoutes);

// error handling middleware
app.use(errorHandler);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.use(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
