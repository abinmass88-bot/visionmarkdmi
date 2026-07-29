const mongoose = require('mongoose');

/**
 * Certificate Schema - Issued credentials upon completing event milestones
 * Relationships: Users -> Certificates, Events -> Certificates
 */
const CertificateSchema = new mongoose.Schema(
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
    certificateHash: {
      type: String,
      required: [true, 'Certificate verification hash is required'],
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Certificate title is required'],
    },
    issueDate: {
      type: Date,
      default: Date.now,
      index: true,
    },
    totalHours: {
      type: Number,
      required: [true, 'Total hours verified is required'],
      min: [0, 'Hours must be non-negative'],
    },
    certificateUrl: {
      type: String,
      required: [true, 'Certificate document URL is required'],
    },
    issuerSignature: {
      name: String,
      title: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
CertificateSchema.index({ certificateHash: 1 }, { unique: true });
CertificateSchema.index({ user: 1, issueDate: -1 });
CertificateSchema.index({ event: 1 });

module.exports = mongoose.model('Certificate', CertificateSchema);
