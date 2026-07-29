const User = require("../models/User");
const Event = require("../models/Event");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getTopVolunteers = asyncHandler(async (req, res) => {
  const { limit = 10 } = req.query;

  const topVolunteers = await User.find({ role: "volunteer" })
    .select("name email avatar volunteerHours badges averageRating")
    .sort({ volunteerHours: -1, averageRating: -1 })
    .limit(Number(limit));

  return res.status(200).json(
    new ApiResponse(200, topVolunteers, "Top volunteers leaderboard retrieved")
  );
});

const getTopOrganizers = asyncHandler(async (req, res) => {
  const { limit = 10 } = req.query;

  const topOrganizers = await Event.aggregate([
    { $group: { _id: "$organizer", totalEventsHosted: { $sum: 1 } } },
    { $sort: { totalEventsHosted: -1 } },
    { $limit: Number(limit) },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "organizerDetails"
      }
    },
    { $unwind: "$organizerDetails" },
    {
      $project: {
        _id: 1,
        totalEventsHosted: 1,
        name: "$organizerDetails.name",
        email: "$organizerDetails.email",
        avatar: "$organizerDetails.avatar",
        averageRating: "$organizerDetails.averageRating"
      }
    }
  ]);

  return res.status(200).json(
    new ApiResponse(200, topOrganizers, "Top organizers leaderboard retrieved")
  );
});

module.exports = {
  getTopVolunteers,
  getTopOrganizers
};
