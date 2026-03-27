const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },

    members: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        role: {
          type: String,
          enum: ["owner", "admin", "member", "viewer"],
          default: "member",
        },
        addedAt: {
          type: Date,
          default: Date.now,
        },
      }
    ],

    status: {
      type: String,
      enum: ["active", "on_hold", "completed", "archived"],
      default: "active"
    },

    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },

    category: {
      type: String,
      default: null,
    },

    visibility: {
      type: String,
      enum: ["private", "internal", "public"],
      default: "private",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Project", projectSchema);
