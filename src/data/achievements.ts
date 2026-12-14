export type AchievementIcon = "award" | "graduation" | "calculator" | "rocket";

export type Achievement = {
  id: string;
  title: string;
  meta?: string; // year or team
  description?: string;
  icon: AchievementIcon;
};

export const achievements: Achievement[] = [
  {
    id: "deploysprint",
    title: "Finalist – DeploySprint 2026",
    meta: "Team BlackOps",
    description:
      "Hands-on experience with Git branching, pull requests, Docker, GitHub Actions, Azure VPS, and live deployment workflows.",
    icon: "rocket",
  },
  {
    id: "presidents-award",
    title: "President's Award for G.C.E. Advanced Level Super Merit",
    meta: "2024",
    icon: "award",
  },
  {
    id: "mahapola",
    title: "Mahapola Higher Education Scholarship",
    icon: "graduation",
  },
  {
    id: "maths-quiz",
    title: "Mathematics Quiz Competition – National Level",
    meta: "2023",
    description: "Northern Province, Second Place",
    icon: "calculator",
  },
];