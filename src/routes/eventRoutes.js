const express = require("express");
const router = express.Router();
const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getEventQRCode
} = require("../controllers/eventController");
const { verifyJWT } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Event publishing, searching, and QR code generation
 */

/**
 * @swagger
 * /events:
 *   get:
 *     summary: Search and list events
 *     tags: [Events]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of events
 *   post:
 *     summary: Create new event (Organizer/Admin)
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [title, description, category, location, startDate, endDate, hoursCredit]
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               category:
 *                 type: string
 *               location:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *               hoursCredit:
 *                 type: number
 *               requiredVolunteers:
 *                 type: number
 *               bannerImage:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Event created
 */
router
  .route("/")
  .get(getAllEvents)
  .post(verifyJWT, authorizeRoles("organizer", "admin"), upload.single("bannerImage"), createEvent);

/**
 * @swagger
 * /events/{id}:
 *   get:
 *     summary: Get event details
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event details
 *   put:
 *     summary: Update event details
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event updated
 *   delete:
 *     summary: Delete event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event deleted
 */
router
  .route("/:id")
  .get(getEventById)
  .put(verifyJWT, authorizeRoles("organizer", "admin"), upload.single("bannerImage"), updateEvent)
  .delete(verifyJWT, authorizeRoles("organizer", "admin"), deleteEvent);

/**
 * @swagger
 * /events/{id}/qrcode:
 *   get:
 *     summary: Generate attendance QR Code for event (Organizer/Admin)
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: QR Code payload and Data URL
 */
router.get("/:id/qrcode", verifyJWT, authorizeRoles("organizer", "admin"), getEventQRCode);

module.exports = router;
