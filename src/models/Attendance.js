const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },
    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    checkInTime: {
      type: Date,
      default: Date.now
    },
    checkOutTime: {
      type: Date
    },
    hoursLogged: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ["present", "absent", "verified"],
      default: "present"
    },
    qrScanned: {
      type: Boolean,
      default: true
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  {
    timestamps: true
  }
);

attendanceSchema.index({ event: 1, volunteer: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
