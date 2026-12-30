import homepage from "../assets/images/house-of-neeya/homepage.png"

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "house-of-neeya",
    name: "House of Neeya",
    category: "Full-stack e-commerce",
    description:
      "A fashion e-commerce platform built for Nigerian customers, featuring product discovery, cart and wishlist management, customer accounts, order tracking, and an admin dashboard for managing products, orders, and sales.",
    image: homepage,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Zustand",
      "TanStack Query",
    ],
    liveUrl: "https://house-of-neeya.vercel.app/",
    githubUrl: "https://github.com/anthonyakachukwu/House-of-Neeya",
    featured: true,
  },
];