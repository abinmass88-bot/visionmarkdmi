const express = require("express");
const router = express.Router();
const {
  getSystemAnalytics,
  getOrganizerAnalytics
} = require("../controllers/analyticsController");
const { verifyJWT } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

/**
 * @swagger
 * tags:
 *   name: Analytics
 *   description: Platform-wide and organizer-specific metrics
 */

/**
 * @swagger
 * /analytics/system:
 *   get:
 *     summary: Get overall platform analytics (Admin only)
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: System metrics
 */
router.get("/system", verifyJWT, authorizeRoles("admin"), getSystemAnalytics);

/**
 * @swagger
 * /analytics/organizer:
 *   get:
 *     summary: Get organizer-specific event and attendance metrics
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Organizer metrics
 */
router.get("/organizer", verifyJWT, authorizeRoles("organizer", "admin"), getOrganizerAnalytics);

module.exports = router;
