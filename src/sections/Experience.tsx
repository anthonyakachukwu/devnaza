import { m, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Code2,
} from "lucide-react";

import SectionLabel from "../components/ui/SectionLabel";
import { FaChalkboardTeacher } from "react-icons/fa";

const introductionVariants: Variants = {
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

const timelineVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const experienceVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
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

const PHOENNIX_START_DATE = new Date("2027-01-04T00:00:00+01:00");

function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const [hasStarted, setHasStarted] = useState(
    () => Date.now() >= PHOENNIX_START_DATE.getTime(),
  );

  // Automatically update the role status when the start date arrives.
  useEffect(() => {
    if (hasStarted) return;

    const timeUntilStart = PHOENNIX_START_DATE.getTime() - Date.now();

    const timeout = window.setTimeout(() => {
      setHasStarted(true);
    }, Math.max(timeUntilStart, 0));

    return () => window.clearTimeout(timeout);
  }, [hasStarted]);

  const experiences = [

    {
      id: "phoennixai",
      role: "Intern Software Developer",
      organization: "PhoennixAI",
      period: hasStarted ? "January 2027 – Present" : "Starts 4 January 2027",
      status: hasStarted ? "Present" : "Incoming",
      description: hasStarted
        ? "Contributing to the software development team as an intern, working on assigned features and fixes, collaborating through pull requests and code reviews, and building my skills in software testing."
        : "Joining the software development team.",
      icon: BriefcaseBusiness,
      featured: true,
    },
    {
      id: "independent-development",
      role: "Independent Frontend Developer",
      organization: "Personal & Project-Based Work",
      period: "Ongoing",
      description:
        "Designing and developing web applications independently, turning product requirements and interface designs into functional, responsive experiences.",
      highlights: [
        "Built House of Neeya, a full-stack fashion e-commerce platform with customer and admin experiences.",
        "Developed Maglo Finance, a finance dashboard with invoice management and data visualisation.",
        "Built Taskly, a task management application with Firebase authentication and real-time data.",
        "Developed NextGen NFT Marketplace with reusable interfaces and multiple application routes.",
      ],
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Firebase",
      ],
      icon: Code2,
      featured: false,
    },
    {
      id: "edes-technologies",
      role: "IT Skill Instructor & Web Development Trainer",
      organization: "EDES Technologies Baupma",
      period: "March 2018 – July 2018",
      description:
        "Delivered practical technology instruction, introducing students to web development fundamentals and digital productivity tools.",
      highlights: [
        "Designed and delivered HTML5, CSS, and JavaScript training to over 50 students.",
        "Guided students through practical, project-based learning.",
        "Taught Office Suite and graphic design tools, including CorelDraw and Photoshop.",
      ],
      technologies: [
        "HTML5",
        "CSS",
        "JavaScript",
        "Technical Instruction",
      ],
      icon: FaChalkboardTeacher,
      featured: false,
    },
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        {/* Section introduction */}
        <m.div
          variants={shouldReduceMotion ? undefined : introductionVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col"
        >
          <m.div
            variants={shouldReduceMotion ? undefined : introductionVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            <SectionLabel>Experience & background</SectionLabel>
          </m.div>
          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row">

            <h2 className=" max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-text md:text-5xl">
              The journey behind{" "}
              <span className="text-accent">the work.</span>
            </h2>

            {/* <p className="max-w-sm text-sm leading-7 text-text-muted">
            From building products independently to contributing within
            engineering teams, each experience continues to shape how I
            approach software development.
          </p> */}
          </div>
        </m.div>

        {/* Experience timeline */}
        <div className="relative mt-14">
          <div className="absolute bottom-8 left-8 top-8 hidden w-px bg-border md:block" />

          <m.div
            variants={shouldReduceMotion ? undefined : timelineVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="flex flex-col gap-6"
          >
            {experiences.map((experience) => {
              const Icon = experience.icon;

              return (
                <m.article
                  key={experience.id}
                  variants={shouldReduceMotion ? undefined : experienceVariants}
                  className="relative grid gap-5 md:grid-cols-[64px_1fr]"
                >
                  {/* Timeline marker */}
                  <div className="relative z-10 hidden md:flex md:justify-center">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full border ${experience.featured
                        ? "border-accent/40 bg-accent/10 text-accent"
                        : "border-border bg-surface text-text-muted"
                        }`}
                    >
                      <Icon size={19} strokeWidth={1.7} />
                    </div>
                  </div>

                  {/* Experience card */}
                  <div
                    className={`rounded-xl border p-6 transition-colors duration-300 md:p-8 ${experience.featured
                      ? "border-accent/25 bg-surface"
                      : "border-border-soft bg-surface/70 hover:border-border"
                      }`}
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-lg md:hidden ${experience.featured
                              ? "bg-accent/10 text-accent"
                              : "bg-bg-soft text-text-muted"
                              }`}
                          >
                            <Icon size={18} />
                          </div>

                          <div>
                            <h3 className="font-display text-xl font-semibold text-text md:text-2xl">
                              {experience.role}
                            </h3>

                            <p className="mt-1 text-sm font-medium text-accent">
                              {experience.organization}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {experience.status && (
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${hasStarted
                              ? "bg-accent/10 text-accent"
                              : "border border-accent/30 bg-accent/6 text-accent"
                              }`}
                          >
                            {experience.status}
                          </span>
                        )}

                        <span className="text-xs text-text-subtle">
                          {experience.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 max-w-3xl text-sm leading-7 text-text-muted">
                      {experience.description}
                    </p>

                    <ul className="mt-5 flex flex-col gap-3">
                      {experience.highlights && experience.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm leading-6 text-text-muted"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {experience.technologies && experience.technologies.map((technology) => (
                        <span key={technology} className="tag">
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </m.article>
              );
            })}
          </m.div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
