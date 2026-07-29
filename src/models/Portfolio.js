const mongoose = require('mongoose');

/**
 * Portfolio Schema - 1:1 Showcase entity for Volunteer impact projects & media
 * Relationship: Users -> Portfolio
 */
const PortfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      unique: true, // 1:1 Relationship Enforced
      index: true,
    },
    tagline: {
      type: String,
      maxlength: [150, 'Tagline cannot exceed 150 characters'],
    },
    bio: {
      type: String,
      maxlength: [1500, 'Bio cannot exceed 1500 characters'],
    },
    projectHighlights: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        category: { type: String, required: true },
        projectUrl: { type: String },
        imageUrl: { type: String },
        hoursContributed: { type: Number, default: 0 },
        impactMetrics: { type: String }, // e.g. "Planted 500 trees", "Tutored 40 students"
      },
    ],
    featuredCertificates: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Certificate',
      },
    ],
    socialLinks: {
      linkedin: String,
      github: String,
      twitter: String,
      website: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
PortfolioSchema.index({ user: 1 }, { unique: true });

module.exports = mongoose.model('Portfolio', PortfolioSchema);
