const express = require("express");
const router = express.Router();
const {
  getUserCertificates,
  getCertificateById,
  downloadCertificatePDF,
  verifyCertificatePublic
} = require("../controllers/certificateController");
const { verifyJWT } = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Certificates
 *   description: Certificates retrieval, PDF downloads, and public validation
 */

/**
 * @swagger
 * /certificates/user:
 *   get:
 *     summary: Get logged-in user certificates
 *     tags: [Certificates]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of certificates
 */
router.get("/user", verifyJWT, getUserCertificates);

/**
 * @swagger
 * /certificates/verify/{certificateNumber}:
 *   get:
 *     summary: Publicly verify a certificate by certificate number
 *     tags: [Certificates]
 *     parameters:
 *       - in: path
 *         name: certificateNumber
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Certificate details if valid
 */
router.get("/verify/:certificateNumber", verifyCertificatePublic);

/**
 * @swagger
 * /certificates/{id}:
 *   get:
 *     summary: Get certificate by ID
 *     tags: [Certificates]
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
 *         description: Certificate details
 */
router.get("/:id", verifyJWT, getCertificateById);

/**
 * @swagger
 * /certificates/{id}/download:
 *   get:
 *     summary: Download certificate PDF
 *     tags: [Certificates]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: PDF file stream
 */
router.get("/:id/download", downloadCertificatePDF);

module.exports = router;
