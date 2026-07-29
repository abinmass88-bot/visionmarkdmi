const express = require("express");
const router = express.Router();
const {
  scanQRCodeCheckIn,
  getEventAttendance,
  getUserAttendance,
  manualVerifyAttendance
} = require("../controllers/attendanceController");
const { verifyJWT } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: Attendance verification, QR check-in & automated triggers
 */

/**
 * @swagger
 * /attendance/scan-qr:
 *   post:
 *     summary: Scan Event QR Code to record attendance and trigger automations
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [eventId, qrSecret]
 *             properties:
 *               eventId:
 *                 type: string
 *               qrSecret:
 *                 type: string
 *     responses:
 *       200:
 *         description: Attendance verified and automations executed
 */
router.post("/scan-qr", verifyJWT, authorizeRoles("volunteer"), scanQRCodeCheckIn);

/**
 * @swagger
 * /attendance/user:
 *   get:
 *     summary: Get attendance history of logged-in user
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User attendance records
 */
router.get("/user", verifyJWT, getUserAttendance);

/**
 * @swagger
 * /attendance/event/{eventId}:
 *   get:
 *     summary: Get attendance list for an event
 *     tags: [Attendance]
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
 *         description: Event attendance list
 */
router.get("/event/:eventId", verifyJWT, authorizeRoles("organizer", "admin"), getEventAttendance);

/**
 * @swagger
 * /attendance/manual-verify:
 *   post:
 *     summary: Manually verify volunteer attendance (Organizer/Admin)
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [eventId, volunteerId]
 *             properties:
 *               eventId:
 *                 type: string
 *               volunteerId:
 *                 type: string
 *               hoursLogged:
 *                 type: number
 *     responses:
 *       200:
 *         description: Attendance verified manually
 */
router.post("/manual-verify", verifyJWT, authorizeRoles("organizer", "admin"), manualVerifyAttendance);

module.exports = router;
