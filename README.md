# Volunteer & Event Management REST API (Backend)

Production-grade MVC Node.js/Express REST API backend designed for volunteer and event management with automated workflows, Role-Based Access Control (RBAC), JWT authentication, QR Code attendance tracking, PDF certificate generation, email delivery, and analytics.

---

## 🛠️ Technology Stack & Libraries

- **Core**: Node.js, Express.js
- **Database**: MongoDB & Mongoose ODM
- **Authentication & Security**: JWT (Access & Refresh Tokens), bcryptjs, Helmet, Express-Rate-Limit, CORS
- **Automations & Utilities**:
  - `pdfkit`: Dynamic PDF certificate and resume generation
  - `qrcode`: Event attendance QR Code creation
  - `nodemailer`: Verification, OTP, and certificate email delivery
  - `cloudinary`: File and avatar uploads
  - `multer`: File upload parsing middleware
  - `swagger-ui-express` & `swagger-jsdoc`: OpenAPI 3.0 interactive documentation

---

## 🏛️ Architecture & Project Structure

```
project1/
├── src/
│   ├── config/
│   │   ├── db.js                 # MongoDB connection
│   │   ├── cloudinary.js         # Cloudinary storage handler
│   │   ├── nodemailer.js         # Email transporter configuration
│   │   └── swagger.js            # OpenAPI 3.0 JSDoc setup
│   ├── controllers/              # 13 Controllers for all domain APIs
│   │   ├── analyticsController.js
│   │   ├── applicationController.js
│   │   ├── attendanceController.js
│   │   ├── authController.js
│   │   ├── certificateController.js
│   │   ├── eventController.js
│   │   ├── leaderboardController.js
│   │   ├── notificationController.js
│   │   ├── portfolioController.js
│   │   ├── ratingController.js
│   │   ├── reportController.js
│   │   ├── resumeController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT token verification
│   │   ├── errorMiddleware.js    # Global error handler
│   │   ├── rateLimiter.js        # Express rate limiting
│   │   ├── roleMiddleware.js     # RBAC (volunteer, organizer, admin)
│   │   └── uploadMiddleware.js   # Multer file upload filter
│   ├── models/                   # 10 Mongoose schemas
│   │   ├── Application.js
│   │   ├── Attendance.js
│   │   ├── Certificate.js
│   │   ├── Event.js
│   │   ├── Notification.js
│   │   ├── OTP.js
│   │   ├── Portfolio.js
│   │   ├── Rating.js
│   │   ├── Resume.js
│   │   └── User.js
│   ├── routes/                   # 13 Express routers with Swagger annotations
│   ├── services/                 # Business logic & automation services
│   │   ├── authService.js
│   │   ├── automationService.js  # Automated hours, badges, certificates, portfolio, resume
│   │   ├── emailService.js
│   │   ├── pdfService.js
│   │   ├── qrService.js
│   │   └── reportService.js
│   ├── utils/
│   │   ├── apiError.js
│   │   ├── apiResponse.js
│   │   ├── asyncHandler.js
│   │   └── badgeRules.js
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and adjust settings if needed:
```bash
cp .env.example .env
```

### 3. Run the Development Server
```bash
npm run dev
```

### 4. Interactive API Documentation (Swagger)
Open your browser and navigate to:
```
http://localhost:5000/api-docs
```

---

## ⚡ Automated Workflows

When a volunteer scans an Event's QR code (`POST /api/attendance/scan-qr`) or an organizer manually verifies attendance:

1. **Attendance Record Created**: Timestamp and hours logged are saved.
2. **Volunteer Hours Updated**: `User.volunteerHours` automatically increments.
3. **Badges Granted**: Threshold rules run and grant badges (e.g. 10h, 25h, 50h, 100h).
4. **Portfolio Synced**: Completed event details are added to `User.portfolio`.
5. **Resume Synced**: Volunteer experience is logged in `User.resume`.
6. **Certificate Generated & Emailed**: `PDFKit` creates a PDF certificate, saved to Cloudinary and emailed via `Nodemailer`.
7. **Notification Sent**: Real-time notification created for the volunteer.

---

## 🔑 Role-Based Access Control (RBAC)

| Endpoint Group | Accessible Roles |
|---|---|
| `GET /api/events` | Public |
| `POST /api/applications` | Volunteer |
| `POST /api/events` | Organizer, Admin |
| `GET /api/events/:id/qrcode` | Organizer, Admin |
| `POST /api/attendance/scan-qr` | Volunteer |
| `POST /api/ratings/volunteer` | Organizer, Admin |
| `GET /api/analytics/system` | Admin |
| `GET /api/reports/system` | Admin |
