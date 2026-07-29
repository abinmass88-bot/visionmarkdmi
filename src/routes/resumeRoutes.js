const express = require("express");
const router = express.Router();
const {
  getResume,
  updateResume,
  downloadResumePDF
} = require("../controllers/resumeController");
const { verifyJWT } = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Resume Builder
 *   description: Resume data management and PDF generation
 */

/**
 * @swagger
 * /resume/me:
 *   get:
 *     summary: Get logged-in user's resume data
 *     tags: [Resume Builder]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Resume data
 *   put:
 *     summary: Update resume details
 *     tags: [Resume Builder]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               personalDetails:
 *                 type: object
 *               workExperience:
 *                 type: array
 *               education:
 *                 type: array
 *               skills:
 *                 type: array
 *     responses:
 *       200:
 *         description: Resume updated
 */
router
  .route("/me")
  .get(verifyJWT, getResume)
  .put(verifyJWT, updateResume);

/**
 * @swagger
 * /resume/download-pdf:
 *   get:
 *     summary: Download resume as formatted PDF
 *     tags: [Resume Builder]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: PDF file stream
 */
router.get("/download-pdf", verifyJWT, downloadResumePDF);

module.exports = router;
