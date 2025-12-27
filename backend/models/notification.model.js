import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema(
  {
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
    },

    type: {
      type: String,
      required: true,
      enum: ["like", "follow", "comment"],
    },
  },
  { timestamps: true, strict: true }
);

const Notification = new mongoose.model("Notification", NotificationSchema);

export default Notification;
