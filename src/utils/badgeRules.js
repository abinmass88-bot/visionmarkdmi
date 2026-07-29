const BADGE_DEFINITIONS = [
  {
    name: "Newbie Volunteer",
    minHours: 1,
    icon: "🌱",
    description: "Completed your first volunteer hour."
  },
  {
    name: "Community Helper",
    minHours: 10,
    icon: "🤝",
    description: "Dedicated 10 hours to community causes."
  },
  {
    name: "Impact Agent",
    minHours: 25,
    icon: "⭐",
    description: "Reached 25 total volunteer hours."
  },
  {
    name: "Bronze Leader",
    minHours: 50,
    icon: "🥉",
    description: "Completed 50 hours of exceptional volunteer service."
  },
  {
    name: "Silver Hero",
    minHours: 100,
    icon: "🥈",
    description: "Contributed 100 hours of selfless community impact."
  },
  {
    name: "Gold Legend",
    minHours: 250,
    icon: "🥇",
    description: "Achieved an impressive 250 volunteer hours."
  }
];

const evaluateBadges = (currentHours) => {
  return BADGE_DEFINITIONS.filter(b => currentHours >= b.minHours).map(b => ({
    name: b.name,
    icon: b.icon,
    description: b.description,
    unlockedAt: new Date()
  }));
};

module.exports = {
  BADGE_DEFINITIONS,
  evaluateBadges
};
