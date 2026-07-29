const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Event description is required"]
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Community",
        "Environment",
        "Education",
        "Health",
        "Disaster Relief",
        "Animal Welfare",
        "Arts & Culture",
        "Other"
      ]
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    location: {
      type: String,
      required: [true, "Event location is required"]
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"]
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"]
    },
    hoursCredit: {
      type: Number,
      required: true,
      min: [1, "Event must grant at least 1 volunteer hour"]
    },
    requiredVolunteers: {
      type: Number,
      default: 10
    },
    status: {
      type: String,
      enum: ["draft", "published", "ongoing", "completed", "cancelled"],
      default: "published"
    },
    qrSecret: {
      type: String,
      required: true
    },
    bannerImage: {
      type: String,
      default: "https://res.cloudinary.com/demo/image/upload/sample.jpg"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Event", eventSchema);
