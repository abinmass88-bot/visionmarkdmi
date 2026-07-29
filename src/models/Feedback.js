const mongoose = require('mongoose');

/**
 * Feedback Schema - Ratings & Reviews for Events and Volunteer performance
 */
const FeedbackSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Author user reference is required'],
      index: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event reference is required'],
      index: true,
    },
    targetUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Minimum rating is 1'],
      max: [5, 'Maximum rating is 5'],
      index: true,
    },
    comment: {
      type: String,
      maxlength: [1000, 'Comment cannot exceed 1000 characters'],
    },
    categories: {
      punctuality: { type: Number, min: 1, max: 5 },
      teamwork: { type: Number, min: 1, max: 5 },
      communication: { type: Number, min: 1, max: 5 },
      organization: { type: Number, min: 1, max: 5 },
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
FeedbackSchema.index({ event: 1, rating: -1 });
FeedbackSchema.index({ targetUser: 1, rating: -1 });
FeedbackSchema.index({ author: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Feedback', FeedbackSchema);
