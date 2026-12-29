
export type SkillCategory = {
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "State & forms",
    description: "Application state, server data, and form management.",
    skills: [
      "Zustand",
      "TanStack Query",
      "Redux",
      "Context API",
      "Formik",
      "Yup",
    ],
  },
  {
    title: "Backend & APIs",
    description: "Services, API integration, authentication, and databases.",
    skills: [
      "REST APIs",
      "Node.js (Basic)",
      "Supabase",
      "Firebase",
      "Appwrite",
    ],
  },
  {
    title: "Tools & workflow",
    description: "Development, collaboration, and asset management tools.",
    skills: [
      "HTML5",
      "CSS3",
      "Bootstrap",
      "shadcn/ui",
      "Git",
      "GitHub",
      "Vite",
      "VS Code",
      "Figma",
      "Cloudinary",
    ],
  },
  {
    title: "Deployment",
    description: "Platforms for deploying and hosting web applications.",
    skills: ["Netlify", "Vercel", "Render"],
  },
];

export const engineeringStrengths = [
  "Responsive Design",
  "JSON",
  "Debugging",
  "Performance Optimization",
  "UI/UX Implementation",
  "Feature-Based Architecture",
];
