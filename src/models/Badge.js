const mongoose = require('mongoose');

/**
 * Badge Schema - Achievement Badges awarded to Volunteers
 */
const BadgeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Badge name is required'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Badge description is required'],
    },
    iconUrl: {
      type: String,
      required: [true, 'Icon URL is required'],
    },
    category: {
      type: String,
      enum: ['Milestone', 'Category Expert', 'Streak', 'Special Event', 'Leadership'],
      default: 'Milestone',
    },
    level: {
      type: String,
      enum: ['bronze', 'silver', 'gold', 'platinum'],
      default: 'bronze',
    },
    criteria: {
      type: {
        type: String,
        enum: ['hours_count', 'event_count', 'category_hours', 'consecutive_months'],
        required: true,
      },
      threshold: {
        type: Number,
        required: true,
      },
      categoryName: String,
    },
    awardedTo: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        awardedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes
BadgeSchema.index({ name: 1 }, { unique: true });
BadgeSchema.index({ 'awardedTo.user': 1 });

module.exports = mongoose.model('Badge', BadgeSchema);
