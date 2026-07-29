const express = require("express");
const router = express.Router();
const {
  applyForEvent,
  getUserApplications,
  getEventApplications,
  updateApplicationStatus
} = require("../controllers/applicationController");
const { verifyJWT } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

/**
 * @swagger
 * tags:
 *   name: Applications
 *   description: Volunteer event applications and approval lifecycle
 */

/**
 * @swagger
 * /applications:
 *   post:
 *     summary: Apply for an event (Volunteer)
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [eventId]
 *             properties:
 *               eventId:
 *                 type: string
 *               note:
 *                 type: string
 *     responses:
 *       201:
 *         description: Application submitted
 *   get:
 *     summary: Get user applications
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of applications
 */
router
  .route("/")
  .post(verifyJWT, authorizeRoles("volunteer"), applyForEvent)
  .get(verifyJWT, getUserApplications);

/**
 * @swagger
 * /applications/event/{eventId}:
 *   get:
 *     summary: Get all applications for a specific event (Organizer/Admin)
 *     tags: [Applications]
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
 *         description: Applications list for event
 */
router.get("/event/:eventId", verifyJWT, authorizeRoles("organizer", "admin"), getEventApplications);

/**
 * @swagger
 * /applications/{id}/status:
 *   put:
 *     summary: Accept/Reject an application (Organizer/Admin)
 *     tags: [Applications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [accepted, rejected, cancelled]
 *     responses:
 *       200:
 *         description: Status updated
 */
router.put("/:id/status", verifyJWT, authorizeRoles("organizer", "admin"), updateApplicationStatus);

module.exports = router;
