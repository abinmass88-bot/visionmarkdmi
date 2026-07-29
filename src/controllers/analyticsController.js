const User = require("../models/User");
const Event = require("../models/Event");
const Attendance = require("../models/Attendance");
const Certificate = require("../models/Certificate");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getSystemAnalytics = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalVolunteers = await User.countDocuments({ role: "volunteer" });
  const totalOrganizers = await User.countDocuments({ role: "organizer" });
  const totalEvents = await Event.countDocuments();
  const completedEvents = await Event.countDocuments({ status: "completed" });
  const totalCertificates = await Certificate.countDocuments();

  const totalHoursResult = await User.aggregate([
    { $group: { _id: null, totalHours: { $sum: "$volunteerHours" } } }
  ]);
  const totalVolunteerHours = totalHoursResult[0]?.totalHours || 0;

  const categoryStats = await Event.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } }
  ]);

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        totalUsers,
        totalVolunteers,
        totalOrganizers,
        totalEvents,
        completedEvents,
        totalCertificatesIssued: totalCertificates,
        totalVolunteerHoursLogged: totalVolunteerHours,
        categoryStats
      },
      "System analytics retrieved"
    )
  );
});

const getOrganizerAnalytics = asyncHandler(async (req, res) => {
  const organizerId = req.user.role === "admin" && req.query.organizerId ? req.query.organizerId : req.user._id;

  const eventsHosted = await Event.find({ organizer: organizerId });
  const eventIds = eventsHosted.map((e) => e._id);

  const totalEvents = eventsHosted.length;
  const totalAttendance = await Attendance.countDocuments({ event: { $in: eventIds } });

  const totalHoursAwardedResult = await Attendance.aggregate([
    { $match: { event: { $in: eventIds } } },
    { $group: { _id: null, totalHours: { $sum: "$hoursLogged" } } }
  ]);
  const totalHoursAwarded = totalHoursAwardedResult[0]?.totalHours || 0;

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        totalEvents,
        totalAttendance,
        totalHoursAwarded
      },
      "Organizer analytics retrieved"
    )
  );
});

module.exports = {
  getSystemAnalytics,
  getOrganizerAnalytics
};
