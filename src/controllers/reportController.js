const ApiResponse = require("../utils/apiResponse");
const ApiError = require("../utils/apiError");
const asyncHandler = require("../utils/asyncHandler");
const { generateSystemAnalyticsReport, generateEventReport } = require("../services/reportService");

const getSystemReport = asyncHandler(async (req, res) => {
  const report = await generateSystemAnalyticsReport();

  return res.status(200).json(
    new ApiResponse(200, report, "System analytics report generated successfully")
  );
});

const getEventReportData = asyncHandler(async (req, res) => {
  const { eventId } = req.params;
  const report = await generateEventReport(eventId);

  if (!report) {
    throw new ApiError(404, "Event report not found");
  }

  return res.status(200).json(
    new ApiResponse(200, report, "Event report generated successfully")
  );
});

module.exports = {
  getSystemReport,
  getEventReportData
};
