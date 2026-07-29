const crypto = require('crypto');
const { connectDB, disconnectDB } = require('../config/db');
const {
  User,
  Event,
  Application,
  Attendance,
  Certificate,
  Notification,
  Feedback,
  Badge,
  VolunteerHours,
  Resume,
  Portfolio,
  Leaderboard,
  Analytics,
} = require('../models');

/**
 * Production Seed Data Script
 * Seeds comprehensive realistic sample records into all 14 collections.
 */
async function seedDatabase() {
  console.log('[Seed Script] Connecting to database...');
  await connectDB();

  try {
    console.log('[Seed Script] Purging old collection data...');
    await Promise.all([
      User.deleteMany({}),
      Event.deleteMany({}),
      Application.deleteMany({}),
      Attendance.deleteMany({}),
      Certificate.deleteMany({}),
      Notification.deleteMany({}),
      Feedback.deleteMany({}),
      Badge.deleteMany({}),
      VolunteerHours.deleteMany({}),
      Resume.deleteMany({}),
      Portfolio.deleteMany({}),
      Leaderboard.deleteMany({}),
      Analytics.deleteMany({}),
    ]);

    console.log('[Seed Script] Seeding Users...');
    const users = await User.create([
      {
        firstName: 'Alice',
        lastName: 'Smith',
        email: 'alice.smith@volunteer360.org',
        passwordHash: '$2b$10$e8w.D9z4P1.aZ...mockhash1',
        role: 'volunteer',
        phone: '+14155552671',
        address: { street: '123 Market St', city: 'San Francisco', state: 'CA', country: 'USA', zipCode: '94105' },
        skills: ['Teaching', 'Tree Planting', 'First Aid', 'Event Planning'],
        bio: 'Passionate about environmental conservation and community education.',
        totalHoursLogged: 45.5,
        rating: { average: 4.9, count: 8 },
      },
      {
        firstName: 'Bob',
        lastName: 'Jones',
        email: 'bob.jones@volunteer360.org',
        passwordHash: '$2b$10$e8w.D9z4P1.aZ...mockhash2',
        role: 'volunteer',
        phone: '+14155552672',
        address: { street: '456 Mission St', city: 'San Francisco', state: 'CA', country: 'USA', zipCode: '94105' },
        skills: ['Web Development', 'Disaster Response', 'Logistics'],
        bio: 'Tech professional helping non-profits build digital solutions.',
        totalHoursLogged: 62.0,
        rating: { average: 4.8, count: 12 },
      },
      {
        firstName: 'Carol',
        lastName: 'Danvers',
        email: 'carol.danvers@volunteer360.org',
        passwordHash: '$2b$10$e8w.D9z4P1.aZ...mockhash3',
        role: 'volunteer',
        phone: '+14155552673',
        address: { street: '789 Howard St', city: 'San Francisco', state: 'CA', country: 'USA', zipCode: '94103' },
        skills: ['Healthcare', 'First Aid', 'Community Outreach'],
        bio: 'Registered nurse volunteering in community health clinics.',
        totalHoursLogged: 38.0,
        rating: { average: 5.0, count: 5 },
      },
      {
        firstName: 'GreenEarth',
        lastName: 'Foundation',
        email: 'contact@greenearth.org',
        passwordHash: '$2b$10$e8w.D9z4P1.aZ...organizerhash1',
        role: 'organizer',
        phone: '+14155559000',
        address: { street: '500 Pine St', city: 'San Francisco', state: 'CA', country: 'USA', zipCode: '94104' },
        skills: ['Environmental Management', 'Project Coordination'],
        bio: 'Leading urban reforestation and coastal cleanup initiatives.',
      },
      {
        firstName: 'TechForGood',
        lastName: 'Alliance',
        email: 'info@techforgood.org',
        passwordHash: '$2b$10$e8w.D9z4P1.aZ...organizerhash2',
        role: 'organizer',
        phone: '+14155559001',
        address: { street: '100 Howard St', city: 'San Francisco', state: 'CA', country: 'USA', zipCode: '94105' },
        skills: ['Software Engineering', 'Data Analytics'],
        bio: 'Connecting tech volunteers with impact-driven charities.',
      },
      {
        firstName: 'System',
        lastName: 'Admin',
        email: 'admin@volunteer360.org',
        passwordHash: '$2b$10$e8w.D9z4P1.aZ...adminhash',
        role: 'admin',
        phone: '+14155550000',
        bio: 'Volunteer360 Platform Administrator',
      },
    ]);

    const volunteerAlice = users[0];
    const volunteerBob = users[1];
    const volunteerCarol = users[2];
    const organizerGreenEarth = users[3];
    const organizerTechForGood = users[4];

    console.log('[Seed Script] Seeding Events...');
    const events = await Event.create([
      {
        title: 'Golden Gate Park Reforestation Drive 2026',
        description: 'Join GreenEarth Foundation in planting 300 native oak saplings across Golden Gate Park.',
        organizer: organizerGreenEarth._id,
        category: 'Environment',
        location: {
          type: 'Point',
          coordinates: [-122.4862, 37.7694], // [longitude, latitude]
          address: 'Golden Gate Park, Carousel Meadow',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94122',
        },
        startDate: new Date('2026-08-10T09:00:00Z'),
        endDate: new Date('2026-08-10T16:00:00Z'),
        capacity: 50,
        spotsFilled: 2,
        status: 'published',
        requiredSkills: ['Tree Planting', 'Physical Labor'],
        perks: ['Free T-Shirt', 'Lunch Provided', 'Volunteer Certificate'],
        certificateEligible: true,
      },
      {
        title: 'Community Codeathon for Non-Profits',
        description: 'Build open-source websites and mobile apps for local animal shelters and food banks.',
        organizer: organizerTechForGood._id,
        category: 'Technology',
        location: {
          type: 'Point',
          coordinates: [-122.399, 37.789],
          address: 'Salesforce Tower Innovation Hub',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94105',
        },
        startDate: new Date('2026-08-20T10:00:00Z'),
        endDate: new Date('2026-08-21T18:00:00Z'),
        capacity: 30,
        spotsFilled: 2,
        status: 'published',
        requiredSkills: ['Web Development', 'UI/UX Design'],
        perks: ['Mentorship', 'Swag Bag', 'Certificate of Impact'],
        certificateEligible: true,
      },
      {
        title: 'Bay Area Disaster Preparedness Workshop',
        description: 'Emergency response and medical first-responder training for neighborhood leaders.',
        organizer: organizerGreenEarth._id,
        category: 'Disaster Relief',
        location: {
          type: 'Point',
          coordinates: [-122.4194, 37.7749],
          address: 'Civic Center Auditorium',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94102',
        },
        startDate: new Date('2026-07-01T08:00:00Z'),
        endDate: new Date('2026-07-01T17:00:00Z'),
        capacity: 40,
        spotsFilled: 3,
        status: 'completed',
        requiredSkills: ['First Aid', 'Healthcare'],
        perks: ['Red Cross Certification', 'Emergency Kit'],
        certificateEligible: true,
      },
    ]);

    const eventReforestation = events[0];
    const eventCodeathon = events[1];
    const eventDisaster = events[2];

    console.log('[Seed Script] Seeding Applications...');
    const applications = await Application.create([
      {
        user: volunteerAlice._id,
        event: eventReforestation._id,
        status: 'approved',
        appliedAt: new Date('2026-07-15T10:00:00Z'),
        decisionAt: new Date('2026-07-16T12:00:00Z'),
        coverNote: 'Excited to contribute to urban forestry!',
      },
      {
        user: volunteerBob._id,
        event: eventReforestation._id,
        status: 'approved',
        appliedAt: new Date('2026-07-16T11:00:00Z'),
        decisionAt: new Date('2026-07-17T09:00:00Z'),
        coverNote: 'Happy to help with logistics and planting.',
      },
      {
        user: volunteerBob._id,
        event: eventCodeathon._id,
        status: 'approved',
        appliedAt: new Date('2026-07-18T14:00:00Z'),
        decisionAt: new Date('2026-07-19T10:00:00Z'),
        coverNote: 'Full-stack web developer ready to hack.',
      },
      {
        user: volunteerCarol._id,
        event: eventDisaster._id,
        status: 'approved',
        appliedAt: new Date('2026-06-10T09:00:00Z'),
        decisionAt: new Date('2026-06-11T14:00:00Z'),
        coverNote: 'ER Nurse offering CPR instruction assistance.',
      },
    ]);

    console.log('[Seed Script] Seeding Attendance Records...');
    const attendance = await Attendance.create([
      {
        user: volunteerCarol._id,
        event: eventDisaster._id,
        date: new Date('2026-07-01'),
        checkInTime: new Date('2026-07-01T07:55:00Z'),
        checkOutTime: new Date('2026-07-01T17:05:00Z'),
        hoursLogged: 9.0,
        status: 'present',
        verifiedBy: organizerGreenEarth._id,
        notes: 'Led the practical CPR triage station.',
      },
      {
        user: volunteerAlice._id,
        event: eventDisaster._id,
        date: new Date('2026-07-01'),
        checkInTime: new Date('2026-07-01T08:00:00Z'),
        checkOutTime: new Date('2026-07-01T16:00:00Z'),
        hoursLogged: 8.0,
        status: 'present',
        verifiedBy: organizerGreenEarth._id,
      },
    ]);

    console.log('[Seed Script] Seeding Certificates...');
    const certHash1 = crypto.createHash('sha256').update(`cert-${volunteerCarol._id}-${eventDisaster._id}`).digest('hex');
    const certHash2 = crypto.createHash('sha256').update(`cert-${volunteerAlice._id}-${eventDisaster._id}`).digest('hex');

    const certificates = await Certificate.create([
      {
        user: volunteerCarol._id,
        event: eventDisaster._id,
        certificateHash: certHash1,
        title: 'Master First Responder Certificate',
        issueDate: new Date('2026-07-02T10:00:00Z'),
        totalHours: 9.0,
        certificateUrl: `https://volunteer360.org/verify/certs/${certHash1}`,
        issuerSignature: { name: 'Dr. Sarah Lin', title: 'Director, GreenEarth Relief' },
      },
      {
        user: volunteerAlice._id,
        event: eventDisaster._id,
        certificateHash: certHash2,
        title: 'Disaster Relief Volunteer Certificate',
        issueDate: new Date('2026-07-02T10:00:00Z'),
        totalHours: 8.0,
        certificateUrl: `https://volunteer360.org/verify/certs/${certHash2}`,
        issuerSignature: { name: 'Dr. Sarah Lin', title: 'Director, GreenEarth Relief' },
      },
    ]);

    console.log('[Seed Script] Seeding Volunteer Hours Ledger...');
    await VolunteerHours.create([
      {
        user: volunteerAlice._id,
        event: eventDisaster._id,
        date: new Date('2026-07-01'),
        hours: 8.0,
        category: 'Disaster Relief',
        activityDescription: 'Assisted in triage demonstration and safety kit assembly.',
        verificationStatus: 'verified',
        verifiedBy: organizerGreenEarth._id,
      },
      {
        user: volunteerBob._id,
        event: eventCodeathon._id,
        date: new Date('2026-07-15'),
        hours: 14.5,
        category: 'Technology',
        activityDescription: 'Pre-hackathon setup and database configuration for non-profit portals.',
        verificationStatus: 'verified',
        verifiedBy: organizerTechForGood._id,
      },
      {
        user: volunteerCarol._id,
        event: eventDisaster._id,
        date: new Date('2026-07-01'),
        hours: 9.0,
        category: 'Disaster Relief',
        activityDescription: 'CPR instruction lead and safety protocol supervision.',
        verificationStatus: 'verified',
        verifiedBy: organizerGreenEarth._id,
      },
    ]);

    console.log('[Seed Script] Seeding Notifications...');
    await Notification.create([
      {
        user: volunteerAlice._id,
        title: 'Application Approved!',
        message: 'Your application for Golden Gate Park Reforestation Drive 2026 has been approved.',
        type: 'application_update',
        isRead: true,
      },
      {
        user: volunteerCarol._id,
        title: 'Certificate Issued!',
        message: 'Your Master First Responder Certificate is ready for download.',
        type: 'certificate_issued',
        isRead: false,
      },
    ]);

    console.log('[Seed Script] Seeding Feedback...');
    await Feedback.create([
      {
        author: organizerGreenEarth._id,
        event: eventDisaster._id,
        targetUser: volunteerCarol._id,
        rating: 5,
        comment: 'Carol was outstanding in guiding emergency medical scenarios!',
        categories: { punctuality: 5, teamwork: 5, communication: 5, organization: 5 },
      },
    ]);

    console.log('[Seed Script] Seeding Badges...');
    await Badge.create([
      {
        name: 'Eco Warrior Gold',
        description: 'Completed over 40 verified hours in Environmental Conservation.',
        iconUrl: 'https://cdn.volunteer360.org/badges/eco_gold.png',
        category: 'Category Expert',
        level: 'gold',
        criteria: { type: 'category_hours', threshold: 40, categoryName: 'Environment' },
        awardedTo: [{ user: volunteerAlice._id, awardedAt: new Date('2026-06-01') }],
      },
      {
        name: 'Tech Catalyst',
        description: 'Contributed 50+ engineering hours to community non-profits.',
        iconUrl: 'https://cdn.volunteer360.org/badges/tech_catalyst.png',
        category: 'Category Expert',
        level: 'platinum',
        criteria: { type: 'category_hours', threshold: 50, categoryName: 'Technology' },
        awardedTo: [{ user: volunteerBob._id, awardedAt: new Date('2026-07-10') }],
      },
    ]);

    console.log('[Seed Script] Seeding Resumes (1:1 with User)...');
    await Resume.create([
      {
        user: volunteerAlice._id,
        title: 'Alice Smith - Conservation & Community Leader',
        summary: 'Dedicated volunteer with 40+ hours in urban reforestation, educational workshops, and emergency response.',
        skills: ['Tree Planting', 'First Aid', 'Public Speaking', 'Event Planning'],
        workExperiences: [
          { company: 'Sierra Club', position: 'Volunteer Coordinator Assistant', startDate: new Date('2024-01-01'), description: 'Organized weekend hikes and conservation events.' },
        ],
        education: [
          { institution: 'UC Berkeley', degree: 'B.S. Environmental Science', startYear: 2020, endYear: 2024 },
        ],
      },
      {
        user: volunteerBob._id,
        title: 'Bob Jones - Senior Full-Stack Engineer',
        summary: 'Software engineer passionate about leveraging code for social good and non-profit digital transformation.',
        skills: ['Node.js', 'MongoDB', 'React', 'Cloud Architecture', 'Logistics'],
        workExperiences: [
          { company: 'Tech Corp', position: 'Staff Software Engineer', startDate: new Date('2021-03-01'), isCurrent: true },
        ],
        education: [
          { institution: 'Stanford University', degree: 'M.S. Computer Science', startYear: 2018, endYear: 2020 },
        ],
      },
    ]);

    console.log('[Seed Script] Seeding Portfolios (1:1 with User)...');
    await Portfolio.create([
      {
        user: volunteerAlice._id,
        tagline: 'Restoring green spaces one tree at a time.',
        bio: 'Passionate about urban forestry and environmental stewardship in San Francisco.',
        projectHighlights: [
          {
            title: 'Mission District Reforestation',
            description: 'Planted 150 street trees with local neighborhood volunteers.',
            category: 'Environment',
            hoursContributed: 25,
            impactMetrics: '150 trees planted, 40 tonnes CO2 offset estimated',
          },
        ],
        featuredCertificates: [certificates[1]._id],
      },
    ]);

    console.log('[Seed Script] Seeding Leaderboard Snapshot...');
    await Leaderboard.create({
      period: 'all_time',
      periodIdentifier: 'all',
      category: 'global',
      rankings: [
        { user: volunteerBob._id, rank: 1, totalHours: 62.0, eventsCompleted: 5, score: 780 },
        { user: volunteerAlice._id, rank: 2, totalHours: 45.5, eventsCompleted: 4, score: 585 },
        { user: volunteerCarol._id, rank: 3, totalHours: 38.0, eventsCompleted: 3, score: 490 },
      ],
    });

    console.log('[Seed Script] Seeding Analytics Snapshot...');
    await Analytics.create({
      eventCategory: 'Disaster Relief',
      period: '2026-07',
      totalVolunteersJoined: 15,
      totalHoursLogged: 120,
      completionRate: 98.5,
      averageRating: 4.95,
      economicImpactValueUSD: 120 * 31.80,
    });

    console.log('\n[Seed Script] All 14 collections successfully seeded with realistic production data!');
  } catch (err) {
    console.error(`[Seed Script Error] Seeding failed: ${err.message}`);
    console.error(err.stack);
  } finally {
    await disconnectDB();
  }
}

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
