/**
 * Platform Analytics & Metric Aggregation Pipelines
 */

/**
 * 1. Economic Impact & Hours Distribution by Event Category
 * Evaluates volunteer contribution using the official Independent Sector benchmark ($31.80/hr)
 */
const getEconomicImpactPipeline = () => {
  const VOLUNTEER_HOUR_VALUE_USD = 31.80;

  return [
    { $match: { verificationStatus: 'verified' } },
    {
      $group: {
        _id: '$category',
        totalHours: { $sum: '$hours' },
        totalEntries: { $sum: 1 },
        uniqueVolunteers: { $addToSet: '$user' },
      },
    },
    {
      $project: {
        _id: 0,
        category: '$_id',
        totalHoursLogged: { $round: ['$totalHours', 2] },
        totalVolunteers: { $size: '$uniqueVolunteers' },
        economicImpactUSD: { $round: [{ $multiply: ['$totalHours', VOLUNTEER_HOUR_VALUE_USD] }, 2] },
      },
    },
    { $sort: { totalHoursLogged: -1 } },
  ];
};

/**
 * 2. Monthly Application Velocity & Conversion Pipeline
 * Group applications by Month and calculate Approval & Yield rates
 */
const getMonthlyApplicationAnalyticsPipeline = () => {
  return [
    {
      $group: {
        _id: {
          year: { $year: '$appliedAt' },
          month: { $month: '$appliedAt' },
        },
        totalApplications: { $sum: 1 },
        approvedApplications: {
          $sum: { $cond: [{ $eq: ['$status', 'approved'] }, 1, 0] },
        },
        rejectedApplications: {
          $sum: { $cond: [{ $eq: ['$status', 'rejected'] }, 1, 0] },
        },
        pendingApplications: {
          $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] },
        },
      },
    },
    {
      $project: {
        _id: 0,
        period: {
          $concat: [
            { $toString: '$_id.year' },
            '-',
            { $cond: [{ $lt: ['$_id.month', 10] }, { $concat: ['0', { $toString: '$_id.month' }] }, { $toString: '$_id.month' }] },
          ],
        },
        totalApplications: 1,
        approvedApplications: 1,
        rejectedApplications: 1,
        pendingApplications: 1,
        approvalRatePercent: {
          $round: [{ $multiply: [{ $divide: ['$approvedApplications', '$totalApplications'] }, 100] }, 2],
        },
      },
    },
    { $sort: { period: -1 } },
  ];
};

module.exports = {
  getEconomicImpactPipeline,
  getMonthlyApplicationAnalyticsPipeline,
};
