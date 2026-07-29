const Portfolio = require("../models/Portfolio");
const User = require("../models/User");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getUserPortfolio = asyncHandler(async (req, res) => {
  let portfolio = await Portfolio.findOne({ user: req.user._id })
    .populate("user", "name email avatar volunteerHours badges averageRating")
    .populate("completedEvents.event");

  if (!portfolio) {
    portfolio = await Portfolio.create({
      user: req.user._id,
      headline: `Portfolio of ${req.user.name}`
    });
    portfolio = await Portfolio.findById(portfolio._id).populate("user");
  }

  return res.status(200).json(
    new ApiResponse(200, portfolio, "User portfolio retrieved")
  );
});

const getPublicPortfolio = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  const portfolio = await Portfolio.findOne({ user: userId })
    .populate("user", "name avatar volunteerHours badges averageRating skills bio")
    .populate("completedEvents.event", "title category location startDate endDate");

  if (!portfolio) {
    throw new ApiError(404, "Portfolio not found for this user");
  }

  return res.status(200).json(
    new ApiResponse(200, portfolio, "Public portfolio retrieved")
  );
});

const updatePortfolio = asyncHandler(async (req, res) => {
  const { headline, summary, socialLinks, customProjects } = req.body;

  let portfolio = await Portfolio.findOne({ user: req.user._id });
  if (!portfolio) {
    portfolio = new Portfolio({ user: req.user._id });
  }

  if (headline) portfolio.headline = headline;
  if (summary) portfolio.summary = summary;
  if (socialLinks) portfolio.socialLinks = { ...portfolio.socialLinks, ...socialLinks };
  if (customProjects) portfolio.customProjects = customProjects;

  await portfolio.save();

  return res.status(200).json(
    new ApiResponse(200, portfolio, "Portfolio updated successfully")
  );
});

module.exports = {
  getUserPortfolio,
  getPublicPortfolio,
  updatePortfolio
};
