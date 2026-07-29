const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
  {
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    targetUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },
    ratingType: {
      type: String,
      enum: ["volunteer_rating", "organizer_rating"],
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    feedback: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

ratingSchema.index({ reviewer: 1, targetUser: 1, event: 1 }, { unique: true });

module.exports = mongoose.model("Rating", ratingSchema);
