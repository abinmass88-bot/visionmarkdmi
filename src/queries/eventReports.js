const mongoose = require('mongoose');

/**
 * Event Audit & Geospatial Report Aggregation Pipelines
 */

/**
 * 1. Comprehensive Event Audit Pipeline
 * Generates an end-to-end audit for a specific event by joining Applications,
 * Attendance, Certificates, Feedback, and VolunteerHours.
 */
const getComprehensiveEventAuditPipeline = (eventId) => {
  const targetId = typeof eventId === 'string' ? new mongoose.Types.ObjectId(eventId) : eventId;

  return [
    { $match: { _id: targetId } },

    // Lookup Organizer details
    {
      $lookup: {
        from: 'users',
        localField: 'organizer',
        foreignField: '_id',
        pipeline: [{ $project: { firstName: 1, lastName: 1, email: 1 } }],
        as: 'organizerInfo',
      },
    },
    { $unwind: '$organizerInfo' },

    // Lookup Applications
    {
      $lookup: {
        from: 'applications',
        localField: '_id',
        foreignField: 'event',
        as: 'applications',
      },
    },

    // Lookup Attendance
    {
      $lookup: {
        from: 'attendance',
        localField: '_id',
        foreignField: 'event',
        as: 'attendanceRecords',
      },
    },

    // Lookup Volunteer Hours
    {
      $lookup: {
        from: 'volunteerhours',
        localField: '_id',
        foreignField: 'event',
        pipeline: [{ $match: { verificationStatus: 'verified' } }],
        as: 'verifiedHoursRecords',
      },
    },

    // Lookup Certificates Issued
    {
      $lookup: {
        from: 'certificates',
        localField: '_id',
        foreignField: 'event',
        as: 'certificatesIssued',
      },
    },

    // Lookup Event Feedback
    {
      $lookup: {
        from: 'feedbacks',
        localField: '_id',
        foreignField: 'event',
        as: 'feedbackList',
      },
    },

    // Project & Calculate Comprehensive Audit Metrics
    {
      $project: {
        _id: 1,
        title: 1,
        category: 1,
        status: 1,
        startDate: 1,
        endDate: 1,
        capacity: 1,
        organizerName: { $concat: ['$organizerInfo.firstName', ' ', '$organizerInfo.lastName'] },
        totalApplicants: { $size: '$applications' },
        approvedApplicants: {
          $size: {
            $filter: {
              input: '$applications',
              as: 'app',
              cond: { $eq: ['$$app.status', 'approved'] },
            },
          },
        },
        totalAttendeesPresent: {
          $size: {
            $filter: {
              input: '$attendanceRecords',
              as: 'att',
              cond: { $eq: ['$$att.status', 'present'] },
            },
          },
        },
        totalVerifiedHours: { $sum: '$verifiedHoursRecords.hours' },
        certificatesGenerated: { $size: '$certificatesIssued' },
        feedbackCount: { $size: '$feedbackList' },
        averageFeedbackRating: {
          $cond: [
            { $gt: [{ $size: '$feedbackList' }, 0] },
            { $avg: '$feedbackList.rating' },
            0,
          ],
        },
      },
    },
    {
      $addFields: {
        capacityFulfillmentPercent: {
          $round: [{ $multiply: [{ $divide: ['$approvedApplicants', '$capacity'] }, 100] }, 2],
        },
        attendanceYieldPercent: {
          $cond: [
            { $gt: ['$approvedApplicants', 0] },
            { $round: [{ $multiply: [{ $divide: ['$totalAttendeesPresent', '$approvedApplicants'] }, 100] }, 2] },
            0,
          ],
        },
        averageFeedbackRating: { $round: ['$averageFeedbackRating', 2] },
      },
    },
  ];
};

/**
 * 2. Geospatial Event Discovery & Local Demand Pipeline
 * Uses $geoNear stage to calculate distance and query active events near coordinates
 */
const getGeospatialEventCoveragePipeline = (longitude, latitude, maxDistanceMeters = 50000) => {
  return [
    {
      $geoNear: {
        near: { type: 'Point', coordinates: [parseFloat(longitude), parseFloat(latitude)] },
        distanceField: 'distanceMeters',
        maxDistance: maxDistanceMeters,
        spherical: true,
        query: { status: 'published' },
      },
    },
    {
      $project: {
        _id: 1,
        title: 1,
        category: 1,
        city: '$location.city',
        startDate: 1,
        capacity: 1,
        spotsFilled: 1,
        distanceKm: { $round: [{ $divide: ['$distanceMeters', 1000] }, 2] },
        availableSpots: { $subtract: ['$capacity', '$spotsFilled'] },
      },
    },
    { $sort: { distanceMeters: 1 } },
  ];
};

module.exports = {
  getComprehensiveEventAuditPipeline,
  getGeospatialEventCoveragePipeline,
};
