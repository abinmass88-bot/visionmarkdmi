const crypto = require("crypto");
const Event = require("../models/Event");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");
const { generateQRCodeDataURL } = require("../services/qrService");
const { uploadToCloudinary } = require("../config/cloudinary");

const createEvent = asyncHandler(async (req, res) => {
  const { title, description, category, location, startDate, endDate, hoursCredit, requiredVolunteers } = req.body;

  if (!title || !description || !category || !location || !startDate || !endDate || !hoursCredit) {
    throw new ApiError(400, "All required event fields must be provided");
  }

  const qrSecret = crypto.randomBytes(16).toString("hex");

  let bannerImage;
  if (req.file) {
    const uploadResult = await uploadToCloudinary(req.file.buffer, "events");
    bannerImage = uploadResult.secure_url;
  }

  const event = await Event.create({
    title,
    description,
    category,
    organizer: req.user._id,
    location,
    startDate,
    endDate,
    hoursCredit,
    requiredVolunteers: requiredVolunteers || 10,
    qrSecret,
    bannerImage
  });

  return res.status(201).json(
    new ApiResponse(201, event, "Event created successfully")
  );
});

const getAllEvents = asyncHandler(async (req, res) => {
  const { category, status, search, page = 1, limit = 10 } = req.query;

  const query = {};
  if (category) query.category = category;
  if (status) query.status = status;
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { location: { $regex: search, $options: "i" } }
    ];
  }

  const events = await Event.find(query)
    .populate("organizer", "name email avatar")
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ startDate: 1 });

  const total = await Event.countDocuments(query);

  return res.status(200).json(
    new ApiResponse(200, { events, total, page: Number(page), limit: Number(limit) }, "Events retrieved")
  );
});

const getEventById = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id).populate("organizer", "name email avatar");
  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  return res.status(200).json(
    new ApiResponse(200, event, "Event details retrieved")
  );
});

const updateEvent = asyncHandler(async (req, res) => {
  let event = await Event.findById(req.params.id);
  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Not authorized to update this event");
  }

  if (req.file) {
    const uploadResult = await uploadToCloudinary(req.file.buffer, "events");
    req.body.bannerImage = uploadResult.secure_url;
  }

  event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

  return res.status(200).json(
    new ApiResponse(200, event, "Event updated successfully")
  );
});

const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Not authorized to delete this event");
  }

  await Event.findByIdAndDelete(req.params.id);

  return res.status(200).json(
    new ApiResponse(200, null, "Event deleted successfully")
  );
});

const getEventQRCode = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) {
    throw new ApiError(404, "Event not found");
  }

  if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Only event organizers can generate attendance QR codes");
  }

  const payload = {
    eventId: event._id,
    qrSecret: event.qrSecret,
    title: event.title
  };

  const qrCodeDataURL = await generateQRCodeDataURL(payload);

  return res.status(200).json(
    new ApiResponse(200, { qrCodeDataURL, payload }, "Event attendance QR Code generated")
  );
});

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getEventQRCode
};
