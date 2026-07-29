/**
 * MongoDB Native JSON Schema Validation Rules
 * Applied directly at the database collection level via collMod / createCollection
 */
const jsonSchemas = {
  users: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['firstName', 'lastName', 'email', 'passwordHash', 'role', 'status'],
      properties: {
        firstName: { bsonType: 'string', maxLength: 50, description: 'must be a string under 50 chars' },
        lastName: { bsonType: 'string', maxLength: 50, description: 'must be a string under 50 chars' },
        email: { bsonType: 'string', pattern: '^\\w+([.-]?\\w+)*@\\w+([.-]?\\w+)*(\\.\\w{2,3})+$', description: 'valid email format' },
        role: { enum: ['volunteer', 'organizer', 'admin'], description: 'must be a valid role' },
        status: { enum: ['active', 'suspended', 'pending_verification'], description: 'must be a valid status' },
        totalHoursLogged: { bsonType: 'number', minimum: 0, description: 'cannot be negative' },
      },
    },
  },
  events: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['title', 'description', 'organizer', 'category', 'location', 'startDate', 'endDate', 'capacity'],
      properties: {
        title: { bsonType: 'string', maxLength: 120 },
        category: { enum: ['Environment', 'Education', 'Health', 'Disaster Relief', 'Community', 'Animal Welfare', 'Technology'] },
        capacity: { bsonType: 'number', minimum: 1 },
        spotsFilled: { bsonType: 'number', minimum: 0 },
        status: { enum: ['draft', 'published', 'ongoing', 'completed', 'cancelled'] },
        location: {
          bsonType: 'object',
          required: ['type', 'coordinates', 'city'],
          properties: {
            type: { enum: ['Point'] },
            coordinates: { bsonType: 'array', minItems: 2, maxItems: 2 },
            city: { bsonType: 'string' },
          },
        },
      },
    },
  },
  applications: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['user', 'event', 'status', 'appliedAt'],
      properties: {
        user: { bsonType: 'objectId' },
        event: { bsonType: 'objectId' },
        status: { enum: ['pending', 'approved', 'rejected', 'withdrawn'] },
      },
    },
  },
  attendance: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['user', 'event', 'date', 'status'],
      properties: {
        user: { bsonType: 'objectId' },
        event: { bsonType: 'objectId' },
        hoursLogged: { bsonType: 'number', minimum: 0 },
        status: { enum: ['present', 'absent', 'excused', 'late'] },
      },
    },
  },
  certificates: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['user', 'event', 'certificateHash', 'title', 'totalHours', 'certificateUrl'],
      properties: {
        user: { bsonType: 'objectId' },
        event: { bsonType: 'objectId' },
        certificateHash: { bsonType: 'string' },
        totalHours: { bsonType: 'number', minimum: 0 },
      },
    },
  },
  volunteerhours: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['user', 'event', 'date', 'hours', 'category', 'activityDescription', 'verificationStatus'],
      properties: {
        user: { bsonType: 'objectId' },
        event: { bsonType: 'objectId' },
        hours: { bsonType: 'number', minimum: 0.25, maximum: 24 },
        verificationStatus: { enum: ['pending', 'verified', 'rejected'] },
      },
    },
  },
};

module.exports = jsonSchemas;
