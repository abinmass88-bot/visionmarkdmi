const Attendance = require("../models/Attendance");
const Event = require("../models/Event");
const Application = require("../models/Application");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");
const { triggerVolunteerCompletionAutomations } = require("../services/automationService");

const scanQRCodeCheckIn = asyncHandler(async (req, res) => {
  const { eventId, qrSecret } = req.body;

  if (!eventId || !qrSecret) {
    throw new ApiError(400, "Event ID and QR Secret are required");
  }

  const event = await Event.findById(eventId);
  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  if (event.qrSecret !== qrSecret) {
    throw new ApiError(400, "Invalid QR Code payload");
  }

  // Ensure volunteer has applied & been accepted
  const application = await Application.findOne({ event: eventId, volunteer: req.user._id });
  if (!application || application.status !== "accepted") {
    throw new ApiError(403, "You must have an ACCEPTED application to check in for this event");
  }

  let attendance = await Attendance.findOne({ event: eventId, volunteer: req.user._id });

  if (attendance) {
    throw new ApiError(400, "Attendance already recorded for this event");
  }

  attendance = await Attendance.create({
    event: eventId,
    volunteer: req.user._id,
    checkInTime: new Date(),
    hoursLogged: event.hoursCredit,
    status: "verified",
    qrScanned: true,
    verifiedBy: event.organizer
  });

  // Mark application completed
  application.status = "completed";
  await application.save();

  // AUTOMATION ENGINE TRIGGER: Automatically award hours, badges, portfolio, resume & email PDF certificate!
  const automationResult = await triggerVolunteerCompletionAutomations({
    volunteerId: req.user._id,
    eventId: event._id,
    hoursLogged: event.hoursCredit
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      { attendance, automationResult },
      "QR Attendance verified! Hours awarded, badges updated, portfolio synced & certificate emailed."
    )
  );
});

const getEventAttendance = asyncHandler(async (req, res) => {
  const { eventId } = req.params;

  const attendance = await Attendance.find({ event: eventId })
    .populate("volunteer", "name email avatar")
    .sort({ checkInTime: -1 });

  return res.status(200).json(
    new ApiResponse(200, attendance, "Event attendance records retrieved")
  );
});

const getUserAttendance = asyncHandler(async (req, res) => {
  const attendance = await Attendance.find({ volunteer: req.user._id })
    .populate("event")
    .sort({ checkInTime: -1 });

  return res.status(200).json(
    new ApiResponse(200, attendance, "Volunteer attendance history retrieved")
  );
});

const manualVerifyAttendance = asyncHandler(async (req, res) => {
  const { eventId, volunteerId, hoursLogged } = req.body;

  const event = await Event.findById(eventId);
  if (!event) throw new ApiError(404, "Event not found");

  if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Not authorized to verify attendance for this event");
  }

  let attendance = await Attendance.findOne({ event: eventId, volunteer: volunteerId });
  if (!attendance) {
    attendance = await Attendance.create({
      event: eventId,
      volunteer: volunteerId,
      hoursLogged: hoursLogged || event.hoursCredit,
      status: "verified",
      qrScanned: false,
      verifiedBy: req.user._id
    });
  } else {
    attendance.status = "verified";
    attendance.hoursLogged = hoursLogged || event.hoursCredit;
    attendance.verifiedBy = req.user._id;
    await attendance.save();
  }

  const automationResult = await triggerVolunteerCompletionAutomations({
    volunteerId,
    eventId: event._id,
    hoursLogged: hoursLogged || event.hoursCredit
  });

  return res.status(200).json(
    new ApiResponse(200, { attendance, automationResult }, "Manual attendance verified and automations triggered")
  );
});

module.exports = {
  scanQRCodeCheckIn,
  getEventAttendance,
  getUserAttendance,
  manualVerifyAttendance
};
