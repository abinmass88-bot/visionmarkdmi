const mongoose = require('mongoose');

/**
 * Application Schema - Join entity representing User applications for Events
 * Relationships: Users -> Applications, Events -> Applications
 */
const ApplicationSchema = new mongoose.Schema(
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
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'withdrawn'],
      default: 'pending',
      index: true,
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
    decisionAt: {
      type: Date,
    },
    decisionBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    coverNote: {
      type: String,
      maxlength: [500, 'Cover note cannot exceed 500 characters'],
    },
    rejectionReason: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ApplicationSchema.index({ user: 1, event: 1 }, { unique: true });
ApplicationSchema.index({ event: 1, status: 1 });
ApplicationSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model('Application', ApplicationSchema);
