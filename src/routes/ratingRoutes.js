const express = require("express");
const router = express.Router();
const {
  rateVolunteer,
  rateOrganizer,
  getUserRatings
} = require("../controllers/ratingController");
const { verifyJWT } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

/**
 * @swagger
 * tags:
 *   name: Ratings
 *   description: Volunteer and Organizer feedback & ratings
 */

/**
 * @swagger
 * /ratings/volunteer:
 *   post:
 *     summary: Rate a volunteer after an event (Organizer/Admin)
 *     tags: [Ratings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [targetUserId, eventId, rating]
 *             properties:
 *               targetUserId:
 *                 type: string
 *               eventId:
 *                 type: string
 *               rating:
 *                 type: number
 *               feedback:
 *                 type: string
 *     responses:
 *       201:
 *         description: Volunteer rated
 */
router.post("/volunteer", verifyJWT, authorizeRoles("organizer", "admin"), rateVolunteer);

/**
 * @swagger
 * /ratings/organizer:
 *   post:
 *     summary: Rate an event organizer (Volunteer)
 *     tags: [Ratings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [eventId, rating]
 *             properties:
 *               eventId:
 *                 type: string
 *               rating:
 *                 type: number
 *               feedback:
 *                 type: string
 *     responses:
 *       201:
 *         description: Organizer rated
 */
router.post("/organizer", verifyJWT, authorizeRoles("volunteer"), rateOrganizer);

/**
 * @swagger
 * /ratings/user/{userId}:
 *   get:
 *     summary: Get all ratings received by a specific user
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of ratings
 */
router.get("/user/:userId", getUserRatings);

module.exports = router;
