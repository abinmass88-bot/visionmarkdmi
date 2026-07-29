# Volunteer360 Database Architecture

A production-ready MongoDB Atlas database solution for **Volunteer360** using Mongoose, featuring 14 normalized collections, compound & geospatial indexing, native MongoDB JSON Schema validation, realistic seed script, and high-performance aggregation pipelines.

---

## 🌟 Quick Start Guide

### 1. Prerequisites & Installation
Ensure Node.js (`>= v18.0.0`) and MongoDB (local instance or MongoDB Atlas URI) are available.

```bash
# Install dependencies
npm install
```

### 2. Configure Environment
Create a `.env` file in the root directory (optional, defaults to `mongodb://127.0.0.1:27017/volunteer360`):
```env
MONGODB_URI=mongodb://127.0.0.1:27017/volunteer360
NODE_ENV=development
```

### 3. Setup Indexes & JSON Schema Validators
Run the database setup script to build all Mongoose indexes and apply native MongoDB `$jsonSchema` validators:

```bash
npm run setup
```

### 4. Seed Database
Populate all 14 collections with realistic production sample data:

```bash
npm run seed
```

### 5. Execute Aggregation Pipelines & Tests
Run the test script to execute the aggregation pipeline suites and inspect benchmark performance:

```bash
npm run test-queries
```

---

## 📁 Repository Directory Structure

```
volunteer360-database-architecture/
├── README.md
├── package.json
├── docs/
│   └── DATABASE_ARCHITECTURE.md   # Complete Technical Spec, ER Diagrams, Schema Diagrams
├── src/
│   ├── config/
│   │   └── db.js                  # MongoDB Atlas Connection Configuration & Pool Settings
│   ├── models/                    # 14 Mongoose Schemas & Models
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── Application.js
│   │   ├── Attendance.js
│   │   ├── Certificate.js
│   │   ├── Notification.js
│   │   ├── Feedback.js
│   │   ├── Badge.js
│   │   ├── VolunteerHours.js
│   │   ├── Resume.js              # 1:1 with User
│   │   ├── Portfolio.js           # 1:1 with User
│   │   ├── Leaderboard.js
│   │   ├── Analytics.js
│   │   └── index.js
│   ├── queries/                   # High-Performance Aggregation Pipelines
│   │   ├── leaderboards.js        # Global & Category Volunteer Ranking Pipelines
│   │   ├── analytics.js           # Economic Impact & Application Velocity Pipelines
│   │   └── eventReports.js        # Event Audit Reports & Geospatial Radius Searches
│   ├── validators/
│   │   └── jsonSchemas.js         # Native MongoDB JSON Schema Validation Rules
│   └── scripts/
│       ├── setupDatabase.js       # Index Sync & JSON Schema Rule Enforcer
│       ├── seed.js                # Production Seed Script (All 14 Collections)
│       └── testQueries.js         # Aggregation & Reference Population Tester
```

---

## 🗄️ Collections Overview (14 Collections)

1. **Users**: Central identity table (volunteers, organizers, admins). Includes skills array, total hours logged, rating stats, and virtual 1:N / 1:1 population helpers.
2. **Events**: Volunteer opportunities featuring GeoJSON Point location coordinates, category, date range, capacity, and full-text search index.
3. **Applications**: Join entity (`Users -> Applications`, `Events -> Applications`) with unique index `{ user: 1, event: 1 }` preventing duplicate applications.
4. **Attendance**: Track volunteer check-in/check-out timestamps, verified hours, and status (`present`, `absent`, `excused`, `late`).
5. **Certificates**: Issued credentials (`Users -> Certificates`, `Events -> Certificates`) with SHA-256 unique `certificateHash`.
6. **Notifications**: System and application notifications with MongoDB TTL index (`expires: '90d'`).
7. **Feedback**: Ratings & reviews submitted by users for events or volunteers, with category scoring (punctuality, teamwork, communication).
8. **Badges**: Achievement badges awarded to volunteers with progression criteria (e.g. 40+ hours in Environment).
9. **VolunteerHours**: Ledger tracking verified activity hours logged per event with verification workflow status.
10. **Resume**: 1:1 normalized extension of `User` containing work experience, education, certifications, and skills text search index.
11. **Portfolio**: 1:1 normalized extension of `User` featuring project highlights, impact metrics, and featured certificates.
12. **Leaderboard**: Aggregated snapshot rankings (monthly, annual, all-time) for quick leaderboard rendering.
13. **Analytics**: Metric snapshots of volunteer velocity, economic value generated, and category distributions with TTL retention (`365d`).

---

## 🔗 Explicit Relationships

- **Users** $\rightarrow$ `Applications`, `Attendance`, `Certificates`, `Portfolio` (1:1), `Resume` (1:1), `VolunteerHours`, `Feedback`, `Badges`, `Notifications`
- **Events** $\rightarrow$ `Applications`, `Attendance`, `Certificates`, `Feedback`, `VolunteerHours`

---

## 📊 Aggregation Query Highlights

### Global Top Volunteers Ranking
```javascript
const { getGlobalTopVolunteersPipeline } = require('./src/queries/leaderboards');
const results = await VolunteerHours.aggregate(getGlobalTopVolunteersPipeline(10));
```

### Comprehensive Event Audit
```javascript
const { getComprehensiveEventAuditPipeline } = require('./src/queries/eventReports');
const audit = await Event.aggregate(getComprehensiveEventAuditPipeline(eventId));
```

### Geospatial Nearby Event Search
```javascript
const { getGeospatialEventCoveragePipeline } = require('./src/queries/eventReports');
const nearbyEvents = await Event.aggregate(getGeospatialEventCoveragePipeline(-122.4194, 37.7749, 50000));
```

---

## 📄 Complete Architecture Documentation
For complete ER diagrams, document schema diagrams, and index specs, see [docs/DATABASE_ARCHITECTURE.md](docs/DATABASE_ARCHITECTURE.md).