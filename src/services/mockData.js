export const MOCK_USERS = [
  {
    id: 'vol-1',
    name: 'Alex Rivera',
    email: 'alex.rivera@volunteer.org',
    role: 'volunteer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    bio: 'Passionate environmentalist and youth mentor. Dedicated to community building and sustainable living.',
    location: 'San Francisco, CA',
    phone: '+1 (555) 234-5678',
    hoursCount: 142,
    impactPoints: 2850,
    rank: 'Gold Champion',
    joinedDate: '2024-01-15',
    skills: ['Community Outreach', 'First Aid Certified', 'Event Logistics', 'Youth Mentorship', 'Social Media'],
    causes: ['Environment', 'Education', 'Disaster Relief'],
    badges: [
      { id: 'b1', name: 'Eco Warrior', icon: '🌱', description: '50+ Hours in Environmental Projects', earnedDate: '2024-03-10' },
      { id: 'b2', name: 'Rapid Responder', icon: '⚡', description: 'Participated in 3 Emergency Relief Operations', earnedDate: '2024-05-22' },
      { id: 'b3', name: 'Community Pillar', icon: '🏛️', description: '100+ Total Volunteering Hours', earnedDate: '2024-06-18' },
      { id: 'b4', name: 'Master Mentor', icon: '🎓', description: 'Toko 20+ Youth Workshops', earnedDate: '2024-07-04' }
    ]
  },
  {
    id: 'org-1',
    name: 'GreenEarth Alliance',
    email: 'contact@greenearth.org',
    role: 'organizer',
    avatar: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&q=80&w=250',
    bio: 'Non-profit organization committed to urban reforestation, clean water initiatives, and coastal conservation.',
    location: 'Oakland, CA',
    phone: '+1 (555) 987-6543',
    verified: true,
    eventsHosted: 34,
    volunteersEngaged: 1280
  },
  {
    id: 'adm-1',
    name: 'Sarah Connor (Admin)',
    email: 'admin@volunteer360.org',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    bio: 'Volunteer360 Platform Lead Administrator keeping our community safe and verified.',
    location: 'System Command',
    phone: '+1 (555) 000-1122'
  }
];

export const MOCK_EVENTS = [
  {
    id: 'evt-101',
    title: 'Coastal Beach Clean-Up & Dune Restoration',
    category: 'Environment',
    organizerId: 'org-1',
    organizerName: 'GreenEarth Alliance',
    organizerAvatar: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&q=80&w=250',
    banner: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=800',
    date: '2026-08-15',
    time: '09:00 AM - 02:00 PM',
    location: 'Ocean Beach Pier, San Francisco, CA',
    isRemote: false,
    spotsTotal: 50,
    spotsTaken: 38,
    urgency: 'High',
    description: 'Join us for a high-impact coastal cleanup! We will collect micro-plastics, clear invasive beach grasses, and plant native coastal vegetation to protect shoreline habitats.',
    responsibilities: [
      'Collect and categorize marine debris along a 2-mile shoreline stretch',
      'Plant native dune grass to prevent coastal erosion',
      'Assist with data logging for ocean plastic tracking research'
    ],
    perks: ['Free Meal Provided', 'Official Certificate of Impact', 'Custom Eco T-Shirt', 'Transportation Stipend'],
    requiredSkills: ['Physical Stamina', 'Environmental Passion', 'Teamwork'],
    status: 'Upcoming',
    featured: true
  },
  {
    id: 'evt-102',
    title: 'Youth Coding & Robotics Weekend Workshop',
    category: 'Education',
    organizerId: 'org-2',
    organizerName: 'FutureMinds Tech Initiative',
    organizerAvatar: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=250',
    banner: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
    date: '2026-08-20',
    time: '10:00 AM - 04:00 PM',
    location: 'Community Tech Center & Online',
    isRemote: true,
    spotsTotal: 30,
    spotsTaken: 22,
    urgency: 'Medium',
    description: 'Mentor underrepresented middle school students as they learn Scratch, Python, and simple robotics. Remote TAs and on-site mentors needed.',
    responsibilities: [
      'Guide small groups of 3-4 students through interactive coding exercises',
      'Troubleshoot hardware kits and basic code syntax',
      'Encourage student creativity and problem-solving'
    ],
    perks: ['Verified STEM Teaching Certificate', 'LinkedIn Recommendation', 'Swag Pack'],
    requiredSkills: ['Python Basics', 'Patient Mentorship', 'Scratch'],
    status: 'Upcoming',
    featured: true
  },
  {
    id: 'evt-103',
    title: 'Emergency Food Bank Sorting & Package Distribution',
    category: 'Disaster Relief',
    organizerId: 'org-3',
    organizerName: 'Bay Area Relief Network',
    organizerAvatar: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=250',
    banner: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
    date: '2026-08-10',
    time: '08:00 AM - 01:00 PM',
    location: 'Central Warehouse, San Jose, CA',
    isRemote: false,
    spotsTotal: 40,
    spotsTaken: 39,
    urgency: 'Urgent',
    description: 'Help package over 2,000 emergency family food hampers for community members impacted by recent regional severe weather events.',
    responsibilities: [
      'Inspect non-perishable goods and verify expiration dates',
      'Assemble standardized nutritional relief packages',
      'Load delivery trucks for local distribution hubs'
    ],
    perks: ['Breakfast & Lunch', 'Community Impact Badge', 'Emergency Relief Certificate'],
    requiredSkills: ['Organization', 'Heavy Lifting (20lbs)', 'Efficiency'],
    status: 'Upcoming',
    featured: false
  },
  {
    id: 'evt-104',
    title: 'Senior Care Health Companion & Digital Literacy',
    category: 'Healthcare',
    organizerId: 'org-4',
    organizerName: 'SilverCare Health Foundation',
    organizerAvatar: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=250',
    banner: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800',
    date: '2026-08-25',
    time: '01:00 PM - 05:00 PM',
    location: 'Golden Age Retirement Home, SF',
    isRemote: false,
    spotsTotal: 15,
    spotsTaken: 8,
    urgency: 'Low',
    description: 'Spend quality time with senior citizens, assist them in placing video calls to long-distance family, and teach basic smartphone safety.',
    responsibilities: [
      'One-on-one technology assistance (smartphones, tablets, video calls)',
      'Engage in recreational board games and conversation',
      'Assist staff with event refreshment setup'
    ],
    perks: ['Intergenerational Mentorship Hours', 'Caregiving Certificate', 'Free Snacks'],
    requiredSkills: ['Empathy', 'Patience', 'Basic Tech Familiarity'],
    status: 'Upcoming',
    featured: false
  }
];

export const MOCK_APPLICATIONS = [
  {
    id: 'app-1',
    eventId: 'evt-101',
    eventTitle: 'Coastal Beach Clean-Up & Dune Restoration',
    volunteerId: 'vol-1',
    volunteerName: 'Alex Rivera',
    volunteerEmail: 'alex.rivera@volunteer.org',
    volunteerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    appliedDate: '2026-07-28',
    status: 'Approved',
    message: 'Excited to help with coastal restoration! I have prior experience with sand dune planting.'
  },
  {
    id: 'app-2',
    eventId: 'evt-102',
    eventTitle: 'Youth Coding & Robotics Weekend Workshop',
    volunteerId: 'vol-1',
    volunteerName: 'Alex Rivera',
    volunteerEmail: 'alex.rivera@volunteer.org',
    volunteerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    appliedDate: '2026-07-29',
    status: 'Pending',
    message: 'I would love to serve as a remote TA for Python student sessions.'
  },
  {
    id: 'app-3',
    eventId: 'evt-103',
    eventTitle: 'Emergency Food Bank Sorting',
    volunteerId: 'vol-2',
    volunteerName: 'Maria Santos',
    volunteerEmail: 'maria.s@example.com',
    volunteerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
    appliedDate: '2026-07-27',
    status: 'Approved',
    message: 'Available early morning for warehouse loading.'
  }
];

export const MOCK_CERTIFICATES = [
  {
    id: 'cert-1001',
    title: 'Certificate of Environmental Excellence',
    eventTitle: 'Urban Reforestation & Park Cleanup',
    issuedTo: 'Alex Rivera',
    issuerName: 'GreenEarth Alliance',
    issueDate: '2026-06-15',
    hoursCompleted: 24,
    verificationCode: 'V360-ENV-99824',
    signatureUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'cert-1002',
    title: 'Certificate of Disaster Relief Leadership',
    eventTitle: 'Flood Emergency Relief Supply Drive',
    issuedTo: 'Alex Rivera',
    issuerName: 'Bay Area Relief Network',
    issueDate: '2026-05-10',
    hoursCompleted: 36,
    verificationCode: 'V360-DR-44120',
    signatureUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=200'
  }
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Application Approved! 🎉',
    message: 'Your application for "Coastal Beach Clean-Up" has been approved by GreenEarth Alliance.',
    timestamp: '10 minutes ago',
    read: false,
    type: 'success',
    link: '/events/evt-101'
  },
  {
    id: 'notif-2',
    title: 'New Badge Unlocked 🏆',
    message: 'Congratulations! You unlocked the "Master Mentor" badge.',
    timestamp: '2 hours ago',
    read: false,
    type: 'achievement',
    link: '/profile'
  },
  {
    id: 'notif-3',
    title: 'Upcoming Event Tomorrow ⏰',
    message: 'Reminder: Emergency Food Bank Sorting starts tomorrow at 8:00 AM.',
    timestamp: '1 day ago',
    read: true,
    type: 'info',
    link: '/events/evt-103'
  }
];

export const MOCK_COMMUNITY_POSTS = [
  {
    id: 'post-1',
    author: 'Alex Rivera',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    authorRole: 'Gold Volunteer',
    timestamp: '3 hours ago',
    content: 'Just completed our weekend dune restoration project at Ocean Beach! Over 400 lbs of plastic collected and 120 native grass plugs planted. Small actions compound into huge environmental wins! 🌊🌱',
    image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&q=80&w=800',
    likes: 42,
    comments: [
      { id: 'c1', user: 'Maria Santos', text: 'Amazing effort Alex! Can not wait for the next event.' },
      { id: 'c2', user: 'GreenEarth Alliance', text: 'Thank you for your tireless leadership!' }
    ],
    tags: ['#Environment', '#CleanUp', '#Volunteering']
  },
  {
    id: 'post-2',
    author: 'FutureMinds Tech Initiative',
    authorAvatar: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=250',
    authorRole: 'Verified Organizer',
    timestamp: 'Yesterday',
    content: 'We are seeking 8 additional volunteer mentors for our upcoming Youth Robotics workshop! No expert coding required — just patience and enthusiasm. Link in event tab! 🤖💻',
    image: null,
    likes: 28,
    comments: [
      { id: 'c3', user: 'David Kim', text: 'Signed up! Looking forward to helping out.' }
    ],
    tags: ['#Education', '#STEM', '#Mentorship']
  }
];

export const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Elena Rostova', hours: 215, impactPoints: 4300, badge: '👑 Platinum Legend', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250' },
  { rank: 2, name: 'Alex Rivera', hours: 142, impactPoints: 2850, badge: '🥇 Gold Champion', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250' },
  { rank: 3, name: 'Marcus Chen', hours: 128, impactPoints: 2560, badge: '🥈 Silver Hero', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250' },
  { rank: 4, name: 'Sarah Jenkins', hours: 110, impactPoints: 2200, badge: '🥉 Bronze Leader', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250' },
  { rank: 5, name: 'Carlos Mendez', hours: 96, impactPoints: 1920, badge: '⭐ Rising Star', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250' }
];

export const MOCK_ANALYTICS = {
  monthlyHours: [
    { month: 'Jan', hours: 45, events: 4 },
    { month: 'Feb', hours: 60, events: 6 },
    { month: 'Mar', hours: 75, events: 7 },
    { month: 'Apr', hours: 90, events: 8 },
    { month: 'May', hours: 110, events: 10 },
    { month: 'Jun', hours: 130, events: 11 },
    { month: 'Jul', hours: 142, events: 12 }
  ],
  categoryBreakdown: [
    { category: 'Environment', percentage: 40, color: '#10b981' },
    { category: 'Education', percentage: 30, color: '#6366f1' },
    { category: 'Disaster Relief', percentage: 18, color: '#f59e0b' },
    { category: 'Healthcare', percentage: 12, color: '#ec4899' }
  ],
  impactMetrics: {
    totalVolunteers: 12450,
    totalOrganizations: 840,
    totalHoursLogged: 158400,
    economicValueGenerated: '$4,593,600'
  }
};
