const User = require("../models/User");
const Event = require("../models/Event");
const Attendance = require("../models/Attendance");
const Certificate = require("../models/Certificate");

const generateSystemAnalyticsReport = async () => {
  const totalUsers = await User.countDocuments();
  const totalVolunteers = await User.countDocuments({ role: "volunteer" });
  const totalOrganizers = await User.countDocuments({ role: "organizer" });
  const totalEvents = await Event.countDocuments();
  const activeEvents = await Event.countDocuments({ status: "published" });
  const completedEvents = await Event.countDocuments({ status: "completed" });
  const totalCertificates = await Certificate.countDocuments();

  const totalHoursResult = await User.aggregate([
    { $group: { _id: null, totalHours: { $sum: "$volunteerHours" } } }
  ]);

  const totalHoursLogged = totalHoursResult[0]?.totalHours || 0;

  const categoryBreakdown = await Event.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } }
  ]);

  return {
    timestamp: new Date(),
    summary: {
      totalUsers,
      totalVolunteers,
      totalOrganizers,
      totalEvents,
      activeEvents,
      completedEvents,
      totalCertificatesIssued: totalCertificates,
      totalVolunteerHoursLogged: totalHoursLogged
    },
    categoryBreakdown
  };
};

const generateEventReport = async (eventId) => {
  const event = await Event.findById(eventId).populate("organizer", "name email");
  if (!event) return null;

  const attendanceRecords = await Attendance.find({ event: eventId }).populate("volunteer", "name email");
  const totalAttendees = attendanceRecords.length;
  const totalHoursGranted = attendanceRecords.reduce((acc, curr) => acc + (curr.hoursLogged || 0), 0);

  return {
    event: {
      id: event._id,
      title: event.title,
      category: event.category,
      organizer: event.organizer?.name,
      location: event.location,
      startDate: event.startDate,
      endDate: event.endDate
    },
    metrics: {
      totalAttendees,
      totalHoursGranted
    },
    attendees: attendanceRecords.map((a) => ({
      volunteerName: a.volunteer?.name,
      volunteerEmail: a.volunteer?.email,
      checkInTime: a.checkInTime,
      hoursLogged: a.hoursLogged,
      status: a.status
    }))
  };
};

module.exports = {
  generateSystemAnalyticsReport,
  generateEventReport
};
