import { m, useReducedMotion, type Variants } from "framer-motion";
import {
  Blocks,
  Gauge,
  GitBranch,
  SearchCode,
} from "lucide-react";
import SectionLabel from "../components/ui/SectionLabel";

const contentVariants: Variants = {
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

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const approachVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 18,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

const approaches = [
  {
    number: "01",
    icon: SearchCode,
    title: "Understand the problem",
    description:
      "I start by understanding the requirements, user needs, and constraints before deciding how to implement a solution.",
  },
  {
    number: "02",
    icon: Blocks,
    title: "Build with structure",
    description:
      "I break applications into reusable components, organize responsibilities clearly, and keep code maintainable as features grow.",
  },
  {
    number: "03",
    icon: Gauge,
    title: "Refine the experience",
    description:
      "I pay attention to responsive behaviour, accessibility, performance, and the small interaction details that improve usability.",
  },
  {
    number: "04",
    icon: GitBranch,
    title: "Improve continuously",
    description:
      "I use version control, review implementation decisions, learn from feedback, and refine solutions rather than settling for the first working version.",
  },
];

function EngineeringApproach() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="approach" className="section">
      <div className="container">
        <m.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={shouldReduceMotion ? undefined : contentVariants}
        >
          <SectionLabel>How I work</SectionLabel>
        </m.div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <m.div
            variants={shouldReduceMotion ? undefined : listVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <m.h2 variants={shouldReduceMotion ? undefined : contentVariants} className="font-display text-4xl font-semibold leading-tight tracking-tight text-text md:text-5xl">
              Good engineering starts with{" "}
              <span className="text-accent">good decisions.</span>
            </m.h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-text-muted">
              Building software is more than making features work. It's about
              understanding the problem, choosing sensible solutions, and
              creating a foundation that can evolve without becoming difficult
              to maintain.
            </p>
          </m.div>

          <m.div
            variants={shouldReduceMotion ? undefined : listVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="divide-y divide-border-soft border-y border-border-soft"
          >
            {approaches.map((approach) => {
              const Icon = approach.icon;

              return (
                <m.article
                  key={approach.number}
                  variants={shouldReduceMotion ? undefined : approachVariants}
                  className="group grid gap-4 py-7 sm:grid-cols-[48px_1fr] sm:gap-6"
                >
                  <div className="flex items-center justify-between sm:block">
                    <span className="font-mono text-xs text-text-subtle">
                      {approach.number}
                    </span>

                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      className="text-accent transition-transform duration-300 group-hover:translate-x-1 sm:mt-5"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-medium text-text">
                      {approach.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-text-muted">
                      {approach.description}
                    </p>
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

export default EngineeringApproach;
