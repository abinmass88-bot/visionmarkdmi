const Rating = require("../models/Rating");
const User = require("../models/User");
const Event = require("../models/Event");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const rateVolunteer = asyncHandler(async (req, res) => {
  const { targetUserId, eventId, rating, feedback } = req.body;

  if (!targetUserId || !eventId || !rating) {
    throw new ApiError(400, "Target volunteer ID, Event ID, and rating (1-5) are required");
  }

  const event = await Event.findById(eventId);
  if (!event) throw new ApiError(404, "Event not found");

  if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    throw new ApiError(403, "Only event organizers can rate volunteers for this event");
  }

  const ratingDoc = await Rating.create({
    reviewer: req.user._id,
    targetUser: targetUserId,
    event: eventId,
    ratingType: "volunteer_rating",
    rating,
    feedback: feedback || ""
  });

  // Recalculate average rating of target volunteer
  const allRatings = await Rating.find({ targetUser: targetUserId });
  const avg = allRatings.reduce((acc, curr) => acc + curr.rating, 0) / allRatings.length;

  await User.findByIdAndUpdate(targetUserId, {
    averageRating: parseFloat(avg.toFixed(2)),
    totalRatingsCount: allRatings.length
  });

  return res.status(201).json(
    new ApiResponse(201, ratingDoc, "Volunteer rated successfully")
  );
});

const rateOrganizer = asyncHandler(async (req, res) => {
  const { eventId, rating, feedback } = req.body;

  if (!eventId || !rating) {
    throw new ApiError(400, "Event ID and rating (1-5) are required");
  }

  const event = await Event.findById(eventId);
  if (!event) throw new ApiError(404, "Event not found");

  const organizerId = event.organizer;

  const ratingDoc = await Rating.create({
    reviewer: req.user._id,
    targetUser: organizerId,
    event: eventId,
    ratingType: "organizer_rating",
    rating,
    feedback: feedback || ""
  });

  const allRatings = await Rating.find({ targetUser: organizerId });
  const avg = allRatings.reduce((acc, curr) => acc + curr.rating, 0) / allRatings.length;

  await User.findByIdAndUpdate(organizerId, {
    averageRating: parseFloat(avg.toFixed(2)),
    totalRatingsCount: allRatings.length
  });

  return res.status(201).json(
    new ApiResponse(201, ratingDoc, "Organizer rated successfully")
  );
});

const getUserRatings = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  const ratings = await Rating.find({ targetUser: userId })
    .populate("reviewer", "name avatar role")
    .populate("event", "title")
    .sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(200, ratings, "User ratings retrieved")
  );
});

module.exports = {
  rateVolunteer,
  rateOrganizer,
  getUserRatings
};
