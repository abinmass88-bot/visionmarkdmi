const User = require("../models/User");
const Event = require("../models/Event");
const Certificate = require("../models/Certificate");
const Portfolio = require("../models/Portfolio");
const Resume = require("../models/Resume");
const Notification = require("../models/Notification");
const { evaluateBadges } = require("../utils/badgeRules");
const { generateCertificateBuffer } = require("./pdfService");
const { uploadToCloudinary } = require("../config/cloudinary");
const { sendCertificateNotificationEmail } = require("./emailService");

/**
 * Main automation pipeline executed after volunteer attendance is verified.
 */
const triggerVolunteerCompletionAutomations = async ({ volunteerId, eventId, hoursLogged }) => {
  console.log(`[Automation Engine] Triggering automations for Volunteer ${volunteerId} on Event ${eventId}`);

  const user = await User.findById(volunteerId);
  const event = await Event.findById(eventId).populate("organizer", "name email");

  if (!user || !event) {
    console.error("[Automation Engine Error] User or Event not found.");
    return;
  }

  // 1. Automatically update Volunteer Hours
  const updatedHours = (user.volunteerHours || 0) + (hoursLogged || event.hoursCredit || 0);
  user.volunteerHours = updatedHours;

  // 2. Automatically update Badges
  const earnedBadges = evaluateBadges(updatedHours);
  const existingBadgeNames = user.badges.map((b) => b.name);
  const newBadges = earnedBadges.filter((b) => !existingBadgeNames.includes(b.name));

  if (newBadges.length > 0) {
    user.badges.push(...newBadges);
    for (const badge of newBadges) {
      await Notification.create({
        user: user._id,
        title: "New Badge Unlocked! 🎉",
        message: `You unlocked the '${badge.name}' badge!`,
        type: "badge"
      });
    }
  }

  await user.save();

  // 3. Automatically generate Certificate & Save Record
  const certificateNumber = `CERT-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const pdfBuffer = await generateCertificateBuffer({
    userName: user.name,
    eventTitle: event.title,
    hoursAwarded: hoursLogged || event.hoursCredit,
    issueDate: new Date(),
    certificateNumber
  });

  const uploadResult = await uploadToCloudinary(pdfBuffer, "certificates");
  const certificateUrl = uploadResult.secure_url;

  const certificateDoc = await Certificate.create({
    user: user._id,
    event: event._id,
    certificateNumber,
    pdfUrl: certificateUrl,
    hoursAwarded: hoursLogged || event.hoursCredit
  });

  // 4. Automatically Email Certificate
  await sendCertificateNotificationEmail(
    user.email,
    user.name,
    event.title,
    pdfBuffer,
    certificateNumber
  );

  // 5. Automatically update Portfolio
  let portfolio = await Portfolio.findOne({ user: user._id });
  if (!portfolio) {
    portfolio = await Portfolio.create({ user: user._id });
  }

  const alreadyInPortfolio = portfolio.completedEvents.some(
    (e) => e.event?.toString() === event._id.toString()
  );

  if (!alreadyInPortfolio) {
    portfolio.completedEvents.push({
      event: event._id,
      title: event.title,
      category: event.category,
      hours: hoursLogged || event.hoursCredit,
      completedAt: new Date()
    });
    await portfolio.save();
  }

  // 6. Automatically update Resume
  let resume = await Resume.findOne({ user: user._id });
  if (!resume) {
    resume = await Resume.create({
      user: user._id,
      personalDetails: { fullName: user.name, summary: user.bio }
    });
  }

  const alreadyInResume = resume.volunteerExperiences.some(
    (v) => v.eventTitle === event.title
  );

  if (!alreadyInResume) {
    resume.volunteerExperiences.push({
      eventTitle: event.title,
      organizerName: event.organizer?.name || "Organization",
      hours: hoursLogged || event.hoursCredit,
      dateCompleted: new Date(),
      description: event.description
    });
    await resume.save();
  }

  // Pushing completion Notification
  await Notification.create({
    user: user._id,
    title: "Event Attendance & Certificate Issued!",
    message: `You earned ${hoursLogged || event.hoursCredit} hours for completing '${event.title}'. Certificate emailed!`,
    type: "certificate",
    relatedId: certificateDoc._id
  });

  console.log(`[Automation Engine Success] Completed automations for ${user.email}`);

  return {
    hoursLogged: hoursLogged || event.hoursCredit,
    totalVolunteerHours: user.volunteerHours,
    badgesEarned: newBadges,
    certificateUrl
  };
};

module.exports = {
  triggerVolunteerCompletionAutomations
};
