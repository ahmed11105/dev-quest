import type { LocalProgress } from "@/lib/progress";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  check: (progress: LocalProgress) => boolean;
}

export const achievements: Achievement[] = [
  // Mission milestones
  {
    id: "first-blood",
    title: "First Blood",
    description: "Complete your first mission",
    icon: "🗡️",
    check: (p) => Object.keys(p.completedMissions).length >= 1,
  },
  {
    id: "five-streak",
    title: "Five Streak",
    description: "Complete 5 missions",
    icon: "🔥",
    check: (p) => Object.keys(p.completedMissions).length >= 5,
  },
  {
    id: "halfway-hero",
    title: "Halfway Hero",
    description: "Complete 12 missions",
    icon: "⚔️",
    check: (p) => Object.keys(p.completedMissions).length >= 12,
  },
  {
    id: "mission-master",
    title: "Mission Master",
    description: "Complete all 25 missions",
    icon: "👑",
    check: (p) => Object.keys(p.completedMissions).length >= 25,
  },

  // Boss milestones
  {
    id: "boss-slayer",
    title: "Boss Slayer",
    description: "Defeat your first boss",
    icon: "🐉",
    check: (p) => Object.keys(p.completedBosses).length >= 1,
  },
  {
    id: "boss-hunter",
    title: "Boss Hunter",
    description: "Defeat 3 bosses",
    icon: "💀",
    check: (p) => Object.keys(p.completedBosses).length >= 3,
  },
  {
    id: "boss-conqueror",
    title: "Boss Conqueror",
    description: "Defeat all 5 bosses",
    icon: "🏆",
    check: (p) => Object.keys(p.completedBosses).length >= 5,
  },

  // XP milestones
  {
    id: "xp-500",
    title: "Getting Started",
    description: "Earn 500 XP",
    icon: "⭐",
    check: (p) => p.totalXp >= 500,
  },
  {
    id: "xp-2000",
    title: "Rising Star",
    description: "Earn 2,000 XP",
    icon: "🌟",
    check: (p) => p.totalXp >= 2000,
  },
  {
    id: "xp-5000",
    title: "XP Legend",
    description: "Earn 5,000 XP",
    icon: "💫",
    check: (p) => p.totalXp >= 5000,
  },

  // Level milestones
  {
    id: "level-3",
    title: "Database Initiate",
    description: "Unlock Level 3",
    icon: "🗄️",
    check: (p) => p.currentLevel >= 3,
  },
  {
    id: "level-5",
    title: "Full Stack Warrior",
    description: "Unlock Level 5",
    icon: "🚀",
    check: (p) => p.currentLevel >= 5,
  },

  // Level completions (all missions + boss in a level)
  {
    id: "forge-master",
    title: "Forge Master",
    description: "Complete all of Level 1",
    icon: "🔥",
    check: (p) =>
      [1, 2, 3, 4, 5].every((m) => p.completedMissions[`1-${m}`]) &&
      p.completedBosses["1"],
  },
  {
    id: "api-architect",
    title: "API Architect",
    description: "Complete all of Level 2",
    icon: "🌐",
    check: (p) =>
      [1, 2, 3, 4, 5].every((m) => p.completedMissions[`2-${m}`]) &&
      p.completedBosses["2"],
  },
  {
    id: "data-lord",
    title: "Data Lord",
    description: "Complete all of Level 3",
    icon: "🗄️",
    check: (p) =>
      [1, 2, 3, 4, 5].every((m) => p.completedMissions[`3-${m}`]) &&
      p.completedBosses["3"],
  },
  {
    id: "auth-guardian",
    title: "Auth Guardian",
    description: "Complete all of Level 4",
    icon: "🛡️",
    check: (p) =>
      [1, 2, 3, 4, 5].every((m) => p.completedMissions[`4-${m}`]) &&
      p.completedBosses["4"],
  },
  {
    id: "launch-commander",
    title: "Launch Commander",
    description: "Complete all of Level 5",
    icon: "🚀",
    check: (p) =>
      [1, 2, 3, 4, 5].every((m) => p.completedMissions[`5-${m}`]) &&
      p.completedBosses["5"],
  },

  // Portfolio projects
  {
    id: "first-deploy",
    title: "First Deploy",
    description: "Submit your first portfolio project",
    icon: "🌍",
    check: (p) => Object.keys(p.projectUrls).length >= 1,
  },
  {
    id: "portfolio-complete",
    title: "Portfolio Complete",
    description: "Submit all 5 portfolio projects",
    icon: "💼",
    check: (p) => Object.keys(p.projectUrls).length >= 5,
  },

  // Ultimate
  {
    id: "dev-quest-complete",
    title: "Dev Quest Complete",
    description: "Complete everything in Dev Quest",
    icon: "🎓",
    check: (p) =>
      Object.keys(p.completedMissions).length >= 25 &&
      Object.keys(p.completedBosses).length >= 5 &&
      Object.keys(p.projectUrls).length >= 5,
  },
];
