import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      immutable: true,
    },

    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    text: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: "",
    },

    image: {
      type: String,
      trim: true,
      maxlength: 2048,
      default: "",
      validate: {
        validator: (value) =>
          !value || /^https?:\/\/.+/i.test(value),
        message: "Invalid image URL",
      },
    },

    video: {
      type: String,
      trim: true,
      maxlength: 2048,
      default: "",
      validate: {
        validator: (value) =>
          !value || /^https?:\/\/.+/i.test(value),
        message: "Invalid video URL",
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Prevent empty messages
messageSchema.pre("validate", function () {
  if (!this.text?.trim() && !this.image && !this.video) {
    this.invalidate(
      "text",
      "Message must contain text, image, or video.",
    );
  }

  // Prevent sending a message to yourself
  if (this.senderId?.equals(this.receiverId)) {
    this.invalidate(
      "receiverId",
      "You cannot send a message to yourself.",
    );
  }
});

// Faster conversation queries
messageSchema.index({
  senderId: 1,
  receiverId: 1,
  createdAt: -1,
});

messageSchema.index({
  receiverId: 1,
  senderId: 1,
  createdAt: -1,
});

const Message = mongoose.model("Message", messageSchema);

export default Message;