const mongoose = require('mongoose');

/**
 * Leaderboard Schema - Materialized rankings for fast cached access
 */
const LeaderboardSchema = new mongoose.Schema(
  {
    period: {
      type: String,
      enum: ['monthly', 'annual', 'all_time'],
      required: true,
      index: true,
    },
    periodIdentifier: {
      type: String,
      required: true, // e.g. "2026-07", "2026", "all"
      index: true,
    },
    category: {
      type: String,
      default: 'global', // 'global' or specific categories like 'Environment'
      index: true,
    },
    rankings: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        rank: { type: Number, required: true },
        totalHours: { type: Number, required: true },
        eventsCompleted: { type: Number, default: 0 },
        score: { type: Number, required: true },
      },
    ],
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Unique Index on Period + Identifier + Category
LeaderboardSchema.index({ period: 1, periodIdentifier: 1, category: 1 }, { unique: true });

module.exports = mongoose.model('Leaderboard', LeaderboardSchema);
