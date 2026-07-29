const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    headline: {
      type: String,
      default: "Passionate Volunteer & Community Builder"
    },
    summary: {
      type: String,
      default: "Dedicated to driving positive social and environmental impact."
    },
    completedEvents: [
      {
        event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
        title: String,
        category: String,
        hours: Number,
        completedAt: { type: Date, default: Date.now }
      }
    ],
    customProjects: [
      {
        title: String,
        description: String,
        link: String,
        date: Date
      }
    ],
    socialLinks: {
      linkedin: String,
      github: String,
      twitter: String,
      website: String
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Portfolio", portfolioSchema);
