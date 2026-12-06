import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: [true, "Chat is required"],
      index: true,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    role: {
      type: String,
      enum: ["user", "ai"],
      required: [true, "Role is required"],
    },
  },
  {
    timestamps: { createdAt: "createdAt", updatedAt: "updatedAt" },
    toJSON: {
      transform: (doc, ret) => {
        delete ret.__v;
        return ret;
      },
    },
  }
);

const messageModel = mongoose.model("Message", messageSchema);

export default messageModel