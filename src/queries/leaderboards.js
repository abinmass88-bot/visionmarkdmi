const mongoose = require('mongoose');

/**
 * Leaderboard & Volunteer Ranking Aggregation Pipelines
 * Optimized for production with index hints and minimal projection footprint.
 */

/**
 * 1. Global Top Volunteers Ranking Pipeline
 * Calculates composite ranking score based on:
 * - Verified Volunteer Hours (10 pts per hour)
 * - Average Performance Feedback Rating (20 pts per rating point)
 * - Badges Earned (15 pts per badge)
 */
const getGlobalTopVolunteersPipeline = (limit = 10, startDate = null) => {
  const matchStage = { verificationStatus: 'verified' };
  if (startDate) {
    matchStage.date = { $gte: new Date(startDate) };
  }

  return [
    // Stage 1: Filter verified volunteer hours
    { $match: matchStage },

    // Stage 2: Group by user to aggregate verified hours and unique event count
    {
      $group: {
        _id: '$user',
        totalVerifiedHours: { $sum: '$hours' },
        eventsParticipated: { $addToSet: '$event' },
        lastActiveDate: { $max: '$date' },
      },
    },

    // Stage 3: Project initial aggregated fields
    {
      $project: {
        userId: '$_id',
        totalVerifiedHours: 1,
        eventCount: { $size: '$eventsParticipated' },
        lastActiveDate: 1,
      },
    },

    // Stage 4: Lookup User profile details
    {
      $lookup: {
        from: 'users',
        localField: 'userId',
        foreignField: '_id',
        pipeline: [
          { $project: { firstName: 1, lastName: 1, email: 1, role: 1, 'rating.average': 1, status: 1 } },
        ],
        as: 'userProfile',
      },
    },
    { $unwind: '$userProfile' },

    // Stage 5: Lookup Badges earned by user
    {
      $lookup: {
        from: 'badges',
        let: { uId: '$userId' },
        pipeline: [
          { $match: { $expr: { $in: ['$$uId', '$awardedTo.user'] } } },
          { $count: 'badgeCount' },
        ],
        as: 'badgeStats',
      },
    },

    // Stage 6: Calculate composite ranking score & final format
    {
      $addFields: {
        badgeCount: { $ifNull: [{ $arrayElemAt: ['$badgeStats.badgeCount', 0] }, 0] },
        avgRating: { $ifNull: ['$userProfile.rating.average', 5] },
      },
    },
    {
      $addFields: {
        compositeScore: {
          $add: [
            { $multiply: ['$totalVerifiedHours', 10] },
            { $multiply: ['$avgRating', 20] },
            { $multiply: ['$badgeCount', 15] },
          ],
        },
      },
    },

    // Stage 7: Sort by Composite Score descending
    { $sort: { compositeScore: -1, totalVerifiedHours: -1 } },

    // Stage 8: Limit to Top N
    { $limit: limit },

    // Stage 9: Final Clean Projection
    {
      $project: {
        _id: 0,
        userId: 1,
        volunteerName: { $concat: ['$userProfile.firstName', ' ', '$userProfile.lastName'] },
        email: '$userProfile.email',
        totalVerifiedHours: { $round: ['$totalVerifiedHours', 2] },
        eventCount: 1,
        badgeCount: 1,
        avgRating: 1,
        compositeScore: { $round: ['$compositeScore', 2] },
        lastActiveDate: 1,
      },
    },
  ];
};

/**
 * 2. Category-Specific Volunteer Ranking Pipeline
 * Ranks volunteers within a specific cause category (e.g. 'Environment', 'Disaster Relief')
 */
const getCategoryVolunteerRankingsPipeline = (category, limit = 10) => {
  return [
    {
      $match: {
        category: category,
        verificationStatus: 'verified',
      },
    },
    {
      $group: {
        _id: '$user',
        categoryHours: { $sum: '$hours' },
        categoryEventsCount: { $addToSet: '$event' },
      },
    },
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        pipeline: [{ $project: { firstName: 1, lastName: 1, email: 1 } }],
        as: 'user',
      },
    },
    { $unwind: '$user' },
    {
      $project: {
        _id: 0,
        userId: '$_id',
        volunteerName: { $concat: ['$user.firstName', ' ', '$user.lastName'] },
        email: '$user.email',
        category: category,
        categoryHours: { $round: ['$categoryHours', 2] },
        eventsCount: { $size: '$categoryEventsCount' },
      },
    },
    { $sort: { categoryHours: -1 } },
    { $limit: limit },
  ];
};

module.exports = {
  getGlobalTopVolunteersPipeline,
  getCategoryVolunteerRankingsPipeline,
};
