const mongoose = require('mongoose');

/**
 * Resume Schema - 1:1 Normalized resume entity for Volunteers
 * Relationship: Users -> Resume
 */
const ResumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      unique: true, // 1:1 Relationship Enforced
      index: true,
    },
    title: {
      type: String,
      default: 'Volunteer Profile & Resume',
    },
    summary: {
      type: String,
      maxlength: [2000, 'Summary cannot exceed 2000 characters'],
    },
    workExperiences: [
      {
        company: { type: String, required: true },
        position: { type: String, required: true },
        startDate: { type: Date, required: true },
        endDate: { type: Date },
        isCurrent: { type: Boolean, default: false },
        description: { type: String },
      },
    ],
    education: [
      {
        institution: { type: String, required: true },
        degree: { type: String, required: true },
        fieldOfStudy: { type: String },
        startYear: { type: Number },
        endYear: { type: Number },
      },
    ],
    skills: [
      {
        type: String,
        trim: true,
      },
    ],
    certifications: [
      {
        name: { type: String, required: true },
        issuingOrganization: { type: String, required: true },
        issueDate: { type: Date },
        credentialUrl: { type: String },
      },
    ],
    languages: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

// Indexes
ResumeSchema.index({ user: 1 }, { unique: true });
ResumeSchema.index({ summary: 'text', skills: 'text' });

module.exports = mongoose.model('Resume', ResumeSchema);
