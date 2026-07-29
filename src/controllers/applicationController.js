const Application = require("../models/Application");
const Event = require("../models/Event");
const Notification = require("../models/Notification");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const applyForEvent = asyncHandler(async (req, res) => {
  const { eventId, note } = req.body;

  const event = await Event.findById(eventId);
  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  if (event.status !== "published") {
    throw new ApiError(400, "Event is not accepting applications");
  }

  const existing = await Application.findOne({ event: eventId, volunteer: req.user._id });
  if (existing) {
    throw new ApiError(400, "You have already applied for this event");
  }

  const application = await Application.create({
    event: eventId,
    volunteer: req.user._id,
    note: note || ""
  });

  // Notify Event Organizer
  await Notification.create({
    user: event.organizer,
    title: "New Event Application",
    message: `${req.user.name} applied for your event '${event.title}'`,
    type: "application",
    relatedId: application._id
  });

  return res.status(201).json(
    new ApiResponse(201, application, "Application submitted successfully")
  );
});

const getUserApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ volunteer: req.user._id })
    .populate("event")
    .sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(200, applications, "Volunteer applications retrieved")
  );
});

const getEventApplications = asyncHandler(async (req, res) => {
  const { eventId } = req.params;

  const event = await Event.findById(eventId);
  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Not authorized to view applications for this event");
  }

  const applications = await Application.find({ event: eventId })
    .populate("volunteer", "name email avatar skills volunteerHours averageRating")
    .sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(200, applications, "Event applications retrieved")
  );
});

const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'accepted', 'rejected'

  if (!["accepted", "rejected", "cancelled"].includes(status)) {
    throw new ApiError(400, "Invalid application status");
  }

  const application = await Application.findById(id).populate("event");
  if (!application) {
    throw new ApiError(404, "Application not found");
  }

  if (application.event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Not authorized to update this application");
  }

  application.status = status;
  await application.save();

  // Notify Volunteer
  await Notification.create({
    user: application.volunteer,
    title: `Application ${status.toUpperCase()}`,
    message: `Your application for '${application.event.title}' was ${status}.`,
    type: "application",
    relatedId: application._id
  });

  return res.status(200).json(
    new ApiResponse(200, application, `Application status updated to ${status}`)
  );
});

module.exports = {
  applyForEvent,
  getUserApplications,
  getEventApplications,
  updateApplicationStatus
};
