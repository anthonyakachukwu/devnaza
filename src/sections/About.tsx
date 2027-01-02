import { m, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDownRight, Code2, Layers3, Target } from "lucide-react";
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

const principlesContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const principleVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 20,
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

const principles = [
  {
    icon: Code2,
    title: "Thoughtful implementation",
    description:
      "I care about writing readable, maintainable code and building interfaces that remain easy to work with as applications grow.",
  },
  {
    icon: Layers3,
    title: "Systems thinking",
    description:
      "I look beyond individual components to understand how data, state, architecture, and user interactions fit together.",
  },
  {
    icon: Target,
    title: "Purposeful experiences",
    description:
      "I aim to make digital products intuitive, accessible, and responsive without sacrificing the details that make them feel polished.",
  },
];

function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="section">
      <div className="container">
        <m.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={shouldReduceMotion ? undefined : contentVariants}
        >
          <SectionLabel>About me</SectionLabel>
        </m.div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <m.div
            variants={shouldReduceMotion ? undefined : principlesContainerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <m.h2
              variants={shouldReduceMotion ? undefined : contentVariants}
              className="max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-text md:text-5xl"
            >
              From electronics engineering to{" "}
              <span className="text-accent">building for the web.</span>
            </m.h2>

            <m.div
              variants={shouldReduceMotion ? undefined : contentVariants}
              className="mt-8 max-w-xl space-y-5 text-sm leading-8 text-text-muted"
            >

              <p>
                My background in Electronics and Computer Engineering shaped
                the way I approach problems: break them down, understand how
                the pieces connect, and build solutions with purpose.
              </p>

              <p>
                Through personal projects and practical development, I've
                worked across responsive interfaces, application state,
                authentication, database integration, and full-stack product
                workflows.
              </p>

              <p>
                I'm continually improving my engineering skills and looking
                for opportunities to contribute to a team, learn from
                experienced developers, and build software that people
                genuinely find useful.
              </p>
            </m.div>

            <m.a
              variants={shouldReduceMotion ? undefined : contentVariants}
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              Let's work together
              <ArrowDownRight size={16} />
            </m.a>
          </m.div>

          <m.div
            variants={shouldReduceMotion ? undefined : principlesContainerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-4"
          >
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <m.article
                  key={principle.title}
                  variants={shouldReduceMotion ? undefined : principleVariants}
                  className="surface grid rounded-xl border border-border-soft p-6 transition-colors hover:border-border"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Icon size={20} />
                    </div>

                    <span className="font-mono text-xs text-text-subtle">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-text">
                    {principle.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-text-muted">
                    {principle.description}
                  </p>
                </m.article>
              );
            })}
          </m.div>
        </div>
      </div>
    </section>
  );
}

export default About;
