const mongoose = require('mongoose');

/**
 * Event Schema - Represents volunteer opportunities posted by Organizers
 */
const EventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Event organizer is required'],
      index: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Environment', 'Education', 'Health', 'Disaster Relief', 'Community', 'Animal Welfare', 'Technology'],
      index: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: [true, 'Geospatial coordinates [longitude, latitude] are required'],
      },
      address: String,
      city: { type: String, required: true, index: true },
      state: String,
      zipCode: String,
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
      index: true,
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    capacity: {
      type: Number,
      required: [true, 'Volunteer capacity is required'],
      min: [1, 'Capacity must be at least 1'],
    },
    spotsFilled: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'ongoing', 'completed', 'cancelled'],
      default: 'published',
      index: true,
    },
    requiredSkills: [
      {
        type: String,
        trim: true,
      },
    ],
    perks: [{ type: String }],
    certificateEligible: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
EventSchema.index({ 'location.coordinates': '2dsphere' });
EventSchema.index({ category: 1, status: 1, startDate: 1 });
EventSchema.index({ status: 1, startDate: 1 });
EventSchema.index({ organizer: 1, status: 1 });
EventSchema.index({ 'location.city': 1, category: 1 });
EventSchema.index({ title: 'text', description: 'text', requiredSkills: 'text' }, { weights: { title: 10, requiredSkills: 5, description: 1 } });

// Virtual Population for 1:N Relationships (Events -> Applications, Attendance, Certificates)
EventSchema.virtual('applications', {
  ref: 'Application',
  localField: '_id',
  foreignField: 'event',
});

EventSchema.virtual('attendance', {
  ref: 'Attendance',
  localField: '_id',
  foreignField: 'event',
});

EventSchema.virtual('certificates', {
  ref: 'Certificate',
  localField: '_id',
  foreignField: 'event',
});

EventSchema.virtual('feedback', {
  ref: 'Feedback',
  localField: '_id',
  foreignField: 'event',
});

module.exports = mongoose.model('Event', EventSchema);
