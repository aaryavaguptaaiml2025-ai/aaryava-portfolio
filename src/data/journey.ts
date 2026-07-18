export type JourneyEntry = {
  year: string;
  title: string;
  detail: string;
  current?: boolean;
};

export const journey: JourneyEntry[] = [
  {
    year: "2025",
    title: "Started B.Tech in Computer Science (AI & ML)",
    detail: "Began formal study at Sharda University, Agra, specializing in Artificial Intelligence & Machine Learning.",
  },
  {
    year: "2025",
    title: "Began learning web development and Python",
    detail: "Started building foundations in programming — Python, OOP, and the basics of the modern web.",
  },
  {
    year: "2026",
    title: "Built full-stack applications",
    detail: "Moved from tutorials to real projects — React on the frontend, Node.js and MongoDB on the backend.",
  },
  {
    year: "2026",
    title: "Developed Cognit",
    detail: "Designed and built an AI-powered student productivity platform end-to-end, independently.",
  },
  {
    year: "Present",
    title: "Learning AI/ML, DSA, and preparing for internships",
    detail: "Deepening machine learning fundamentals and data structures while preparing for software engineering internships.",
    current: true,
  },
];

export const growth = [
  { emoji: "📚", text: "Currently learning AI/ML, DSA, and System Design" },
  { emoji: "🚀", text: "Building full-stack projects with React, Node.js, and MongoDB" },
  { emoji: "💡", text: "Exploring AI integration in modern web applications" },
  { emoji: "🎯", text: "Preparing for software engineering internships" },
];
