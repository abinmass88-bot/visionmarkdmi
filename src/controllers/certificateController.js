const Certificate = require("../models/Certificate");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");
const { generateCertificateBuffer } = require("../services/pdfService");

const getUserCertificates = asyncHandler(async (req, res) => {
  const certificates = await Certificate.find({ user: req.user._id })
    .populate("event", "title category startDate endDate organizer")
    .sort({ issueDate: -1 });

  return res.status(200).json(
    new ApiResponse(200, certificates, "User certificates retrieved")
  );
});

const getCertificateById = asyncHandler(async (req, res) => {
  const certificate = await Certificate.findById(req.params.id)
    .populate("user", "name email")
    .populate("event", "title category organizer");

  if (!certificate) {
    throw new ApiError(404, "Certificate not found");
  }

  return res.status(200).json(
    new ApiResponse(200, certificate, "Certificate details retrieved")
  );
});

const downloadCertificatePDF = asyncHandler(async (req, res) => {
  const certificate = await Certificate.findById(req.params.id)
    .populate("user", "name")
    .populate("event", "title");

  if (!certificate) {
    throw new ApiError(404, "Certificate not found");
  }

  const pdfBuffer = await generateCertificateBuffer({
    userName: certificate.user.name,
    eventTitle: certificate.event.title,
    hoursAwarded: certificate.hoursAwarded,
    issueDate: certificate.issueDate,
    certificateNumber: certificate.certificateNumber
  });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=Certificate_${certificate.certificateNumber}.pdf`);
  return res.send(pdfBuffer);
});

const verifyCertificatePublic = asyncHandler(async (req, res) => {
  const { certificateNumber } = req.params;

  const certificate = await Certificate.findOne({ certificateNumber })
    .populate("user", "name email avatar")
    .populate("event", "title category startDate endDate");

  if (!certificate) {
    throw new ApiError(404, "Invalid certificate number. Verification failed.");
  }

  return res.status(200).json(
    new ApiResponse(200, certificate, "Certificate verified successfully")
  );
});

module.exports = {
  getUserCertificates,
  getCertificateById,
  downloadCertificatePDF,
  verifyCertificatePublic
};
