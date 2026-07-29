const express = require("express");
const router = express.Router();
const {
  getTopVolunteers,
  getTopOrganizers
} = require("../controllers/leaderboardController");

/**
 * @swagger
 * tags:
 *   name: Leaderboard
 *   description: Community volunteer and organizer rankings
 */

/**
 * @swagger
 * /leaderboard/volunteers:
 *   get:
 *     summary: Get top volunteers ranked by hours and ratings
 *     tags: [Leaderboard]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Top volunteers list
 */
router.get("/volunteers", getTopVolunteers);

/**
 * @swagger
 * /leaderboard/organizers:
 *   get:
 *     summary: Get top event organizers ranked by events hosted
 *     tags: [Leaderboard]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Top organizers list
 */
router.get("/organizers", getTopOrganizers);

module.exports = router;
