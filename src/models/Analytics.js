const mongoose = require('mongoose');

/**
 * Analytics Schema - Historical snapshots of platform impact, event metrics, and user growth
 */
const AnalyticsSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      index: true,
    },
    eventCategory: {
      type: String,
      index: true,
    },
    period: {
      type: String,
      required: true, // e.g., '2026-Q2', '2026-07'
      index: true,
    },
    totalVolunteersJoined: {
      type: Number,
      default: 0,
    },
    totalHoursLogged: {
      type: Number,
      default: 0,
    },
    completionRate: {
      type: Number,
      default: 0, // percentage 0 - 100
    },
    averageRating: {
      type: Number,
      default: 0,
    },
    economicImpactValueUSD: {
      type: Number,
      default: 0, // calculated based on independent sector volunteer hour valuation ($31.80/hr)
    },
    metricsData: {
      type: mongoose.Schema.Types.Mixed, // Flexible key-value metrics store
    },
    generatedAt: {
      type: Date,
      default: Date.now,
      expires: '365d', // TTL index to cleanup old analytical snapshots after 1 year
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
AnalyticsSchema.index({ eventCategory: 1, period: -1 });
AnalyticsSchema.index({ event: 1, period: -1 });

module.exports = mongoose.model('Analytics', AnalyticsSchema);
