# Volunteer360 - MongoDB Database Architecture & Technical Reference

This document provides the complete technical specification for the **Volunteer360** MongoDB Atlas database, designed using Mongoose ODM, normalized referencing patterns, compound & geospatial indexing strategies, native MongoDB JSON Schema validation, and high-performance aggregation pipelines.

---

## 1. Entity Relationship (ER) Diagram

```mermaid
erDiagram
    USERS {
        ObjectId _id PK
        string firstName
        string lastName
        string email UK
        string role
        string status
        number totalHoursLogged
    }

    EVENTS {
        ObjectId _id PK
        ObjectId organizer FK
        string title
        string category
        object location "GeoJSON Point"
        date startDate
        date endDate
        number capacity
        number spotsFilled
        string status
    }

    APPLICATIONS {
        ObjectId _id PK
        ObjectId user FK
        ObjectId event FK
        string status
        date appliedAt
    }

    ATTENDANCE {
        ObjectId _id PK
        ObjectId user FK
        ObjectId event FK
        date date
        number hoursLogged
        string status
    }

    CERTIFICATES {
        ObjectId _id PK
        ObjectId user FK
        ObjectId event FK
        string certificateHash UK
        string title
        number totalHours
        date issueDate
    }

    NOTIFICATIONS {
        ObjectId _id PK
        ObjectId user FK
        string title
        string type
        boolean isRead
        date createdAt "TTL 90d"
    }

    FEEDBACK {
        ObjectId _id PK
        ObjectId author FK
        ObjectId event FK
        ObjectId targetUser FK
        number rating
        string comment
    }

    BADGES {
        ObjectId _id PK
        string name UK
        string category
        string level
        array awardedTo
    }

    VOLUNTEER_HOURS {
        ObjectId _id PK
        ObjectId user FK
        ObjectId event FK
        date date
        number hours
        string category
        string verificationStatus
    }

    RESUME {
        ObjectId _id PK
        ObjectId user FK UK "1:1"
        string summary
        array workExperiences
        array education
        array skills
    }

    PORTFOLIO {
        ObjectId _id PK
        ObjectId user FK UK "1:1"
        string tagline
        string bio
        array projectHighlights
    }

    LEADERBOARD {
        ObjectId _id PK
        string period
        string periodIdentifier
        string category
        array rankings
    }

    ANALYTICS {
        ObjectId _id PK
        ObjectId event FK
        string eventCategory
        string period
        number totalHoursLogged
        number economicImpactValueUSD
        date generatedAt "TTL 365d"
    }

    USERS ||--o{ APPLICATIONS : "submits"
    USERS ||--o{ ATTENDANCE : "records"
    USERS ||--o{ CERTIFICATES : "receives"
    USERS ||--o| RESUME : "owns (1:1)"
    USERS ||--o| PORTFOLIO : "maintains (1:1)"
    USERS ||--o{ VOLUNTEER_HOURS : "logs"
    USERS ||--o{ FEEDBACK : "writes"
    USERS ||--o{ NOTIFICATIONS : "receives"
    USERS ||--o{ BADGES : "earns"

    EVENTS ||--o{ APPLICATIONS : "receives"
    EVENTS ||--o{ ATTENDANCE : "tracks"
    EVENTS ||--o{ CERTIFICATES : "generates"
    EVENTS ||--o{ FEEDBACK : "collects"
    EVENTS ||--o{ VOLUNTEER_HOURS : "attributes"

    USERS ||--o{ LEADERBOARD : "ranks"
    EVENTS ||--o{ ANALYTICS : "logs"
```

---

## 2. Document Schema Diagram

```mermaid
graph TD
    subgraph Core Entities
        User["User Document<br/>(Volunteers, Organizers, Admins)"]
        Event["Event Document<br/>(GeoJSON Point Location, Skills)"]
    end

    subgraph Relational Join Collections
        App["Application<br/>{ user: Ref, event: Ref }"]
        Att["Attendance<br/>{ user: Ref, event: Ref, status }"]
        Cert["Certificate<br/>{ user: Ref, event: Ref, hash: UK }"]
        VHours["VolunteerHours<br/>{ user: Ref, event: Ref, hours }"]
        Fb["Feedback<br/>{ author: Ref, event: Ref, target: Ref }"]
    end

    subgraph 1:1 Normalized Extensions
        Res["Resume<br/>{ user: Ref UK }"]
        Port["Portfolio<br/>{ user: Ref UK }"]
    end

    subgraph User Rewards & Engagement
        Notif["Notification<br/>{ user: Ref, TTL: 90d }"]
        Bdg["Badge<br/>{ awardedTo: [{ user: Ref }] }"]
        Lbrd["Leaderboard<br/>{ period, rankings: [{ user: Ref }] }"]
        Ana["Analytics<br/>{ eventCategory, period, TTL: 365d }"]
    end

    User -->|1:N Virtual Ref| App
    User -->|1:N Virtual Ref| Att
    User -->|1:N Virtual Ref| Cert
    User -->|1:1 Virtual Ref| Res
    User -->|1:1 Virtual Ref| Port
    User -->|1:N Virtual Ref| VHours

    Event -->|1:N Virtual Ref| App
    Event -->|1:N Virtual Ref| Att
    Event -->|1:N Virtual Ref| Cert
    Event -->|1:N Virtual Ref| Fb
```

---

## 3. Explicit Relationship Mapping

| Source Entity | Target Entity | Relationship Type | Key Field Reference | Mongoose Pattern |
|---|---|---|---|---|
| **Users** | **Applications** | 1 : N | `Application.user` -> `User._id` | Virtual Populate / Ref |
| **Users** | **Attendance** | 1 : N | `Attendance.user` -> `User._id` | Virtual Populate / Ref |
| **Users** | **Certificates** | 1 : N | `Certificate.user` -> `User._id` | Virtual Populate / Ref |
| **Users** | **Portfolio** | 1 : 1 | `Portfolio.user` -> `User._id` (Unique) | Virtual Populate (justOne) |
| **Users** | **Resume** | 1 : 1 | `Resume.user` -> `User._id` (Unique) | Virtual Populate (justOne) |
| **Events** | **Applications** | 1 : N | `Application.event` -> `Event._id` | Virtual Populate / Ref |
| **Events** | **Attendance** | 1 : N | `Attendance.event` -> `Event._id` | Virtual Populate / Ref |
| **Events** | **Certificates** | 1 : N | `Certificate.event` -> `Event._id` | Virtual Populate / Ref |

---

## 4. Index Catalog & Optimization Strategies

| Collection | Index Fields | Index Type | Purpose / Query Access Pattern |
|---|---|---|---|
| `users` | `{ email: 1 }` | Unique B-Tree | Fast user authentication lookup |
| `users` | `{ role: 1, status: 1 }` | Compound | Filtering active volunteers vs organizers |
| `users` | `{ totalHoursLogged: -1 }` | B-Tree | Fast sorted list of top contributors |
| `events` | `{ "location.coordinates": "2dsphere" }` | Geospatial 2dsphere | Location-based event radius discovery (`$geoNear`) |
| `events` | `{ category: 1, status: 1, startDate: 1 }` | Compound | Category listing with status and date filter |
| `events` | `{ title: "text", description: "text" }` | Text Search | Multi-field text search on title & description |
| `applications` | `{ user: 1, event: 1 }` | Unique Compound | Prevent duplicate applications per user-event pair |
| `applications` | `{ event: 1, status: 1 }` | Compound | Fast applicant status queries for organizers |
| `attendance` | `{ user: 1, event: 1, date: 1 }` | Unique Compound | Prevent duplicate check-ins on same date |
| `certificates` | `{ certificateHash: 1 }` | Unique B-Tree | Instant credential verification URL lookup |
| `notifications` | `{ createdAt: 1 }` | TTL (`expires: '90d'`) | Automatic deletion of unread notifications after 90 days |
| `volunteerhours` | `{ user: 1, verificationStatus: 1, date: -1 }` | Compound | User verified hours ledger history query |
| `resumes` | `{ user: 1 }` | Unique B-Tree | Enforces 1:1 relationship with User |
| `portfolios` | `{ user: 1 }` | Unique B-Tree | Enforces 1:1 relationship with User |
| `leaderboards` | `{ period: 1, periodIdentifier: 1, category: 1 }` | Unique Compound | Fast retrieval of pre-aggregated ranking snapshots |
| `analytics` | `{ generatedAt: 1 }` | TTL (`expires: '365d'`) | Clean up old analytical snapshots after 1 year |

---

## 5. Validation Rules Architecture

Dual-tier validation ensures data integrity across application and database layers:

1. **Mongoose Application Layer Validation**:
   - Custom Regex for email (`/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/`) and phone (`/^\+?[1-9]\d{1,14}$/`).
   - Range validators for hours (`0.25 <= hours <= 24`) and ratings (`1 <= rating <= 5`).
   - Enum validation for roles (`volunteer`, `organizer`, `admin`), categories, and application statuses.
2. **MongoDB Native JSON Schema Validation (`$jsonSchema`)**:
   - Admin/Dev commands in `src/validators/jsonSchemas.js` apply `$jsonSchema` rules to the MongoDB cluster via `collMod`.
   - Prevents invalid document insertions even when executing direct MongoDB driver scripts or external REST services.

---

## 6. Aggregation Pipelines Summary

1. **Global Leaderboard Pipeline (`src/queries/leaderboards.js`)**:
   - Groups verified hours per user, performs `$lookup` to join user profiles and earned badges, and computes a composite weighted score:
     $$\text{Composite Score} = (\text{Hours} \times 10) + (\text{Avg Rating} \times 20) + (\text{Badge Count} \times 15)$$
2. **Economic Impact Pipeline (`src/queries/analytics.js`)**:
   - Sums total verified hours per category and applies Independent Sector valuation ($31.80/hr).
3. **Comprehensive Event Audit Pipeline (`src/queries/eventReports.js`)**:
   - Joins 5 related collections (`applications`, `attendance`, `volunteerhours`, `certificates`, `feedbacks`) in a single `$lookup` pipeline to produce a 360-degree event metric audit.
4. **Geospatial Discovery Pipeline (`src/queries/eventReports.js`)**:
   - Performs `$geoNear` to return active events within a given kilometer radius of a user's location.

---

## 7. Production MongoDB Atlas Optimization Guidelines

- **Connection Pool**: Configured in `src/config/db.js` (`maxPoolSize: 50`, `minPoolSize: 10`).
- **Auto-Indexing**: Disabled in production (`autoIndex: false` when `NODE_ENV === 'production'`) to avoid operational overhead during startup.
- **Sharding Strategy**:
  - `volunteerhours`: Sharded on `{ user: 1, date: 1 }` (Hashed/Range strategy for write scalability).
  - `notifications`: Sharded on `{ user: 1, createdAt: 1 }` to isolate user notification reads.
