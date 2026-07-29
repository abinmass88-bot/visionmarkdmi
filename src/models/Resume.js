const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    personalDetails: {
      fullName: String,
      phone: String,
      location: String,
      website: String,
      summary: String
    },
    workExperience: [
      {
        company: String,
        position: String,
        startDate: String,
        endDate: String,
        description: String
      }
    ],
    education: [
      {
        institution: String,
        degree: String,
        fieldOfStudy: String,
        startYear: String,
        endYear: String
      }
    ],
    volunteerExperiences: [
      {
        eventTitle: String,
        organizerName: String,
        hours: Number,
        dateCompleted: Date,
        description: String
      }
    ],
    skills: [String],
    certificates: [
      {
        title: String,
        issuer: String,
        issueDate: Date,
        certificateNumber: String
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Resume", resumeSchema);
