const express = require("express");
const router = express.Router();
const {
  getSystemReport,
  getEventReportData
} = require("../controllers/reportController");
const { verifyJWT } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: System analytics and event report generation
 */

/**
 * @swagger
 * /reports/system:
 *   get:
 *     summary: Export full system analytics report (Admin only)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: System report object
 */
router.get("/system", verifyJWT, authorizeRoles("admin"), getSystemReport);

/**
 * @swagger
 * /reports/event/{eventId}:
 *   get:
 *     summary: Export attendance & performance report for an event
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event report object
 */
router.get("/event/:eventId", verifyJWT, authorizeRoles("organizer", "admin"), getEventReportData);

module.exports = router;
