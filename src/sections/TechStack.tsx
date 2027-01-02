import { m, useReducedMotion, type Variants } from "framer-motion";
import {
  Code2,
  Layers3,
  Server,
  Workflow,
  Cloud,
} from "lucide-react";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiGit,
  SiGithub,
  SiVite,
  SiFigma,
  SiCloudinary,
  SiNetlify,
  SiVercel,
  SiNodedotjs,
  SiSupabase,
  SiFirebase,
  SiAppwrite,
  SiRedux,
  SiFormik,
  SiTanstack,
  SiRender,
  SiShadcnui,
  SiNpm,
} from "react-icons/si";

import { FaNetworkWired } from "react-icons/fa";
import type { IconType } from "react-icons";

import SectionLabel from "../components/ui/SectionLabel";
import {
  skillCategories,
  engineeringStrengths,
} from "../data/skills";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { GiBearFace } from "react-icons/gi";

const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

const coreTechnologies = [
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#FFFFFF",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
];

const technologyIcons: Record<string, IconType> = {
  Zustand: GiBearFace,
  "TanStack Query": SiTanstack,
  Redux: SiRedux,
  "Context API": TbApi,
  Formik: SiFormik,
  Yup: SiNpm,

  "REST APIs": FaNetworkWired,
  "Node.js (Basic)": SiNodedotjs,
  Supabase: SiSupabase,
  Firebase: SiFirebase,
  Appwrite: SiAppwrite,

  HTML5: SiHtml5,
  CSS3: SiCss,
  Bootstrap: SiBootstrap,
  "shadcn/ui": SiShadcnui,

  Git: SiGit,
  GitHub: SiGithub,
  Vite: SiVite,
  "VS Code": VscVscode,
  Figma: SiFigma,
  Cloudinary: SiCloudinary,

  Netlify: SiNetlify,
  Vercel: SiVercel,
  Render: SiRender,
};

const categoryIcons = [Layers3, Server, Workflow, Cloud];

function TechStack() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="stack" className="section">
      <div className="container">
        {/* Section introduction */}
        <div className="flex flex-col">
          <m.div
            variants={shouldReduceMotion ? undefined : fadeUpVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            <SectionLabel>Technical toolkit</SectionLabel>
          </m.div>
          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row">

            <m.h2
              variants={shouldReduceMotion ? undefined : fadeUpVariants}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-text md:text-5xl"
            >
              The technologies behind{" "}
              <span className="text-accent">what I build.</span>
            </m.h2>
          </div>
        </div>

        {/* Core technologies */}
        <div className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Core technologies
              </p>

              <p className="mt-2 text-sm text-text-muted">
                My primary frontend stack
              </p>
            </div>

            <Code2 size={22} className="text-text-subtle" />
          </div>

          <m.div
            variants={
              shouldReduceMotion ? undefined : staggerContainerVariants
            }
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {coreTechnologies.map((technology) => {
              const Icon = technology.icon;

              return (
                <m.div
                  key={technology.name}
                  variants={shouldReduceMotion ? undefined : cardVariants}
                  className="group flex min-h-40 flex-col items-center justify-center gap-5 rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-hover md:min-h-47.5"
                >
                  <Icon
                    size={48}
                    color={technology.color}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />

                  <h3 className="text-center font-display text-lg font-semibold text-text transition-colors group-hover:text-accent">
                    {technology.name}
                  </h3>
                </m.div>
              );
            })}
          </m.div>
        </div>

        {/* Supporting technologies */}
        <div className="mt-16">
          <m.div
            variants={fadeUpVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="mb-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-subtle">
              Supporting toolkit
            </p>

            <h3 className="mt-3 font-display text-2xl font-semibold text-text md:text-3xl">
              Beyond the interface.
            </h3>
          </m.div>

          <m.div
            variants={staggerContainerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {skillCategories.map((category, index) => {
              const Icon = categoryIcons[index];

              return (
                <m.article
                  key={category.title}
                  variants={cardVariants}
                  className="rounded-xl border border-border-soft bg-surface p-6 transition-colors duration-300 hover:border-border md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Icon size={19} strokeWidth={1.7} />
                      </div>

                      <h4 className="font-display text-lg font-semibold text-text">
                        {category.title}
                      </h4>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-text-muted">
                    {category.description}
                  </p>

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {category.skills.map((skill) => {
                      const SkillIcon = technologyIcons[skill] ?? Code2;

                      return (
                        <span
                          key={skill}
                          className="tag inline-flex items-center justify-center gap-2"
                        >
                          <SkillIcon size={14} />
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </m.article>
              );
            })}
          </m.div>
        </div>

        {/* Engineering strengths */}
        <m.div
          variants={fadeUpVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-10 rounded-xl border border-accent/20 bg-accent/4 p-6 md:p-8"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xs">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Engineering strengths
              </p>

              <h3 className="mt-3 font-display text-xl font-semibold text-text">
                How I bring it all together.
              </h3>
            </div>

            <div className="flex max-w-3xl flex-wrap gap-2">
              {engineeringStrengths.map((strength) => (
                <span
                  key={strength}
                  className="rounded-md border border-border bg-bg-soft px-3 py-2 text-xs font-medium text-text-muted transition-colors hover:border-accent/50 hover:text-text"
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}

export default TechStack;
