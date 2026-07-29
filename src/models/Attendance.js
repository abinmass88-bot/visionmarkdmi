const mongoose = require('mongoose');

/**
 * Attendance Schema - Tracking volunteer check-in/out and verified hours
 * Relationships: Users -> Attendance, Events -> Attendance
 */
const AttendanceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event reference is required'],
      index: true,
    },
    date: {
      type: Date,
      required: [true, 'Attendance date is required'],
    },
    checkInTime: {
      type: Date,
    },
    checkOutTime: {
      type: Date,
    },
    hoursLogged: {
      type: Number,
      default: 0,
      min: [0, 'Hours logged cannot be negative'],
    },
    status: {
      type: String,
      enum: ['present', 'absent', 'excused', 'late'],
      default: 'present',
      index: true,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    notes: {
      type: String,
      maxlength: [300, 'Notes cannot exceed 300 characters'],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
AttendanceSchema.index({ user: 1, event: 1, date: 1 }, { unique: true });
AttendanceSchema.index({ event: 1, status: 1 });
AttendanceSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model('Attendance', AttendanceSchema);
