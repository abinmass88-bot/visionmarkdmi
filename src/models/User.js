const mongoose = require('mongoose');

/**
 * User Schema - Central entity for Volunteers, Organizers, and Admins
 */
const UserSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
      maxlength: [50, 'First name cannot exceed 50 characters'],
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
      maxlength: [50, 'Last name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email address'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password is required'],
      select: false,
    },
    role: {
      type: String,
      enum: ['volunteer', 'organizer', 'admin'],
      default: 'volunteer',
      index: true,
    },
    phone: {
      type: String,
      trim: true,
      match: [/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number'],
    },
    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      zipCode: String,
    },
    skills: [
      {
        type: String,
        trim: true,
        index: true,
      },
    ],
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot exceed 500 characters'],
    },
    status: {
      type: String,
      enum: ['active', 'suspended', 'pending_verification'],
      default: 'active',
      index: true,
    },
    totalHoursLogged: {
      type: Number,
      default: 0,
      min: [0, 'Logged hours cannot be negative'],
    },
    rating: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes for fast lookup & filtered queries
UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ role: 1, status: 1 });
UserSchema.index({ totalHoursLogged: -1 });
UserSchema.index({ skills: 1, role: 1 });

// Virtual Population for 1:N Relationships (Users -> Applications, Attendance, Certificates, etc.)
UserSchema.virtual('applications', {
  ref: 'Application',
  localField: '_id',
  foreignField: 'user',
});

UserSchema.virtual('attendance', {
  ref: 'Attendance',
  localField: '_id',
  foreignField: 'user',
});

UserSchema.virtual('certificates', {
  ref: 'Certificate',
  localField: '_id',
  foreignField: 'user',
});

UserSchema.virtual('portfolio', {
  ref: 'Portfolio',
  localField: '_id',
  foreignField: 'user',
  justOne: true,
});

UserSchema.virtual('resume', {
  ref: 'Resume',
  localField: '_id',
  foreignField: 'user',
  justOne: true,
});

UserSchema.virtual('volunteerHours', {
  ref: 'VolunteerHours',
  localField: '_id',
  foreignField: 'user',
});

module.exports = mongoose.model('User', UserSchema);
