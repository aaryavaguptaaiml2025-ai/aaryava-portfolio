export type SkillGroup = {
  id: string;
  label: string;
  note: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    note: "Where I write logic",
    items: ["Python", "JavaScript (ES6+)", "Java", "C++", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    label: "Frontend",
    note: "Where I build interfaces",
    items: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "backend",
    label: "Backend",
    note: "Where I build systems",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Firebase Authentication", "Mongoose"],
  },
  {
    id: "database",
    label: "Databases",
    note: "Where data lives",
    items: ["MongoDB (Atlas)"],
  },
  {
    id: "tools",
    label: "Tools & Deployment",
    note: "How I ship",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Render", "Firebase", "Postman", "npm"],
  },
  {
    id: "ai",
    label: "AI Integration",
    note: "Where I add intelligence",
    items: ["LLM API Integration (Claude, Gemini)", "Prompt Engineering", "AI-powered UX Design"],
  },
];

export const currentlyLearning: string[] = [
  "Artificial Intelligence & Machine Learning",
  "Data Structures & Algorithms",
  "TensorFlow",
  "NumPy",
  "Pandas",
  "System Design",
  "TypeScript",
];
