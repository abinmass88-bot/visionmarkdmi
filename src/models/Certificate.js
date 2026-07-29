const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },
    certificateNumber: {
      type: String,
      required: true,
      unique: true
    },
    pdfUrl: {
      type: String,
      required: true
    },
    issueDate: {
      type: Date,
      default: Date.now
    },
    hoursAwarded: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Certificate", certificateSchema);
