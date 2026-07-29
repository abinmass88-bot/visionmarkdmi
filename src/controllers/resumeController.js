const Resume = require("../models/Resume");
const User = require("../models/User");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");
const { generateResumeBuffer } = require("../services/pdfService");

const getResume = asyncHandler(async (req, res) => {
  let resume = await Resume.findOne({ user: req.user._id }).populate("user", "name email volunteerHours badges");

  if (!resume) {
    resume = await Resume.create({
      user: req.user._id,
      personalDetails: {
        fullName: req.user.name,
        summary: req.user.bio || "Dedicated community volunteer."
      }
    });
    resume = await Resume.findById(resume._id).populate("user");
  }

  return res.status(200).json(
    new ApiResponse(200, resume, "Resume data retrieved successfully")
  );
});

const updateResume = asyncHandler(async (req, res) => {
  const { personalDetails, workExperience, education, skills, customCertificates } = req.body;

  let resume = await Resume.findOne({ user: req.user._id });
  if (!resume) {
    resume = new Resume({ user: req.user._id });
  }

  if (personalDetails) resume.personalDetails = { ...resume.personalDetails, ...personalDetails };
  if (workExperience) resume.workExperience = workExperience;
  if (education) resume.education = education;
  if (skills) resume.skills = skills;
  if (customCertificates) resume.certificates = customCertificates;

  await resume.save();

  return res.status(200).json(
    new ApiResponse(200, resume, "Resume updated successfully")
  );
});

const downloadResumePDF = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const resume = await Resume.findOne({ user: req.user._id });

  const pdfBuffer = await generateResumeBuffer(resume, user);

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=Resume_${user.name.replace(/\s+/g, "_")}.pdf`);
  return res.send(pdfBuffer);
});

module.exports = {
  getResume,
  updateResume,
  downloadResumePDF
};
