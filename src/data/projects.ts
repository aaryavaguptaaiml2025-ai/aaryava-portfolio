export type Project = {
  slug: string;
  name: string;
  flagship: boolean;
  tagline: string;
  description: string;
  why: string;
  stack: { group: string; items: string[] }[];
  challenges: string[];
  learned: string[];
  github: string;
  demo: string;
  screenshots: { src: string; alt: string }[];
  roadmap: string[];
  contribution: string;
};

export const projects: Project[] = [
  {
    slug: "cognit",
    name: "Cognit",
    flagship: true,
    tagline: "An AI-powered student productivity platform",
    description:
      "Cognit is an AI-powered student productivity platform designed to help students organize their academic life in one place. It combines task management, notes, Pomodoro sessions, progress tracking, AI assistance, and analytics into a modern, user-friendly web application that encourages productive study habits.",
    why: "I noticed that students often rely on multiple apps for notes, task management, study timers, and AI assistance. I wanted to bring these tools together into a single platform with a clean, modern interface that makes studying more organized and less overwhelming. The project also challenged me to build a real-world full-stack application rather than isolated features.",
    stack: [
      { group: "Frontend", items: ["React", "Vite", "Tailwind CSS", "React Router", "Axios", "Framer Motion"] },
      { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Firebase Authentication"] },
      { group: "Database", items: ["MongoDB Atlas", "Mongoose"] },
      { group: "Deployment", items: ["Vercel (Frontend)", "Render (Backend)"] },
      { group: "AI", items: ["LLM API integration for AI-powered study assistance"] },
    ],
    challenges: [
      "Designing a secure authentication flow using Firebase Authentication and JWT",
      "Migrating from an in-memory OTP system to persistent database storage",
      "Resolving CORS issues between the Vercel frontend and Render backend",
      "Managing API communication, authentication state, and protected routes",
      "Structuring a growing React application into reusable, maintainable components",
      "Designing a consistent premium UI while keeping the application responsive",
      "Managing environment variables and deployment across multiple platforms",
      "Debugging production-only issues that didn't appear during local development",
    ],
    learned: [
      "Designing and building a complete full-stack application from scratch",
      "Structuring scalable React applications",
      "Building secure authentication systems",
      "Creating RESTful APIs",
      "Working with MongoDB and Mongoose",
      "Deploying production applications",
      "Debugging deployment and integration issues",
      "Improving UI/UX through iterative design",
      "Thinking about software architecture instead of individual features",
    ],
    github: "https://github.com/aaryavaguptaaiml2025-ai/EnggStack",
    demo: "https://engg-stack-qol8.vercel.app/",
    screenshots: [
      { src: "/images/cognit-dashboard.png", alt: "Cognit dashboard with today's plan, streak, minutes studied, and level progress" },
      { src: "/images/cognit-ai-chat.png", alt: "Cognit AI Chat interface powered by GPT-4o for concept explanations and study help" },
      { src: "/images/cognit-friends.png", alt: "Cognit Friends panel for connecting with study buddies" },
      { src: "/images/cognit-checklist.png", alt: "Cognit checklist view tracking daily task completion" },
    ],
    roadmap: [
      "AI-powered personalized study recommendations",
      "Smarter analytics and learning insights",
      "Real-time collaboration for shared notes and study groups",
      "Mobile-friendly Progressive Web App (PWA)",
      "Calendar synchronization",
      "Cloud file storage",
      "Advanced achievement and gamification features",
      "Performance optimization and codebase refactoring",
      "Additional AI-powered productivity tools",
    ],
    contribution:
      "Designed and developed independently — covering frontend development, backend development, database design, authentication, deployment, UI/UX design, and feature implementation.",
  },
];
