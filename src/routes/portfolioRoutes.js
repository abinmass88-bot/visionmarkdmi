const express = require("express");
const router = express.Router();
const {
  getUserPortfolio,
  getPublicPortfolio,
  updatePortfolio
} = require("../controllers/portfolioController");
const { verifyJWT } = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Portfolio
 *   description: Dynamic volunteer portfolio management
 */

/**
 * @swagger
 * /portfolio/me:
 *   get:
 *     summary: Get logged-in user portfolio
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User portfolio
 *   put:
 *     summary: Update portfolio details
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               headline:
 *                 type: string
 *               summary:
 *                 type: string
 *               socialLinks:
 *                 type: object
 *     responses:
 *       200:
 *         description: Portfolio updated
 */
router
  .route("/me")
  .get(verifyJWT, getUserPortfolio)
  .put(verifyJWT, updatePortfolio);

/**
 * @swagger
 * /portfolio/public/{userId}:
 *   get:
 *     summary: Get public portfolio of any user
 *     tags: [Portfolio]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Public portfolio details
 */
router.get("/public/:userId", getPublicPortfolio);

module.exports = router;
