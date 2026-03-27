const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    avatar: {
      type: String,
      default: null,
    },

    role: {
      type: String,
      enum: ["admin", "member"],
      default: "member",
    },

    teams: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
      }
    ],

    notificationPreferences: {
      emailOnTaskAssigned: {
        type: Boolean,
        default: true,
      },
      emailOnCommentMention: {
        type: Boolean,
        default: true,
      },
      emailOnProjectUpdate: {
        type: Boolean,
        default: false,
      },
      emailDaily: {
        type: Boolean,
        default: false,
      },
      inAppNotifications: {
        type: Boolean,
        default: true,
      },
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    lastLogin: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
