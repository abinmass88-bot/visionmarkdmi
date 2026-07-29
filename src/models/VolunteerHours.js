const mongoose = require('mongoose');

/**
 * VolunteerHours Schema - Detailed ledger of verified volunteer hours per activity
 */
const VolunteerHoursSchema = new mongoose.Schema(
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
      required: [true, 'Activity date is required'],
      index: true,
    },
    hours: {
      type: Number,
      required: [true, 'Logged hours value is required'],
      min: [0.25, 'Minimum loggable time is 15 minutes (0.25 hrs)'],
      max: [24, 'Cannot log more than 24 hours in a single entry'],
    },
    category: {
      type: String,
      required: [true, 'Activity category is required'],
      index: true,
    },
    activityDescription: {
      type: String,
      required: [true, 'Description of work done is required'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
      index: true,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    verifiedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
VolunteerHoursSchema.index({ user: 1, verificationStatus: 1, date: -1 });
VolunteerHoursSchema.index({ event: 1, verificationStatus: 1 });
VolunteerHoursSchema.index({ category: 1, verificationStatus: 1 });

module.exports = mongoose.model('VolunteerHours', VolunteerHoursSchema);
