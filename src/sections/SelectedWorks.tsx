import { m, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { projects } from "../data/projects";
import SectionLabel from "../components/ui/SectionLabel";

const sectionVariants: Variants = {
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

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

function SelectedWorks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="work" className="section">
      <div className="container">
        <m.div
          variants={shouldReduceMotion ? undefined : sectionVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col"
        >
          <SectionLabel>Selected work</SectionLabel>
          <div className="my-8 flex flex-col justify-between gap-6 md:flex-row">
            <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight text-text md:text-5xl">
              Projects built to {" "}
              <span className="text-accent">solve real problems.</span>
            </h2>
          </div>
        </m.div>

        <m.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={
            shouldReduceMotion
              ? undefined
              : {
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }
          }
          className="space-y-10"
        >
          {projects.map((project) => (
            <m.article
              key={project.id}
              variants={shouldReduceMotion ? undefined : cardVariants}
              className="project-card overflow-hidden rounded-2xl border border-border-soft bg-surface"
            >
              <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
                <div className="project-image flex min-h-70 items-center justify-center overflow-hidden bg-bg-soft lg:min-h-115">
                  <img
                    src={project.image}
                    alt={`${project.name} homepage`}
                    className="block h-auto max-h-115 w-full object-fill"
                  />
                </div>

                <div className="flex flex-col justify-between gap-10 p-7 md:p-10">
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span className="tag tag-accent">
                        {project.category}
                      </span>

                      <span className="font-mono text-xs text-text-subtle">
                        01 / 01
                      </span>
                    </div>

                    <h3 className="font-display text-3xl font-semibold text-text">
                      {project.name}
                    </h3>

                    <p className="mt-5 text-sm leading-7 text-text-muted">
                      {project.description}
                    </p>

                    <div className="mt-8">
                      <p className="mb-3 font-mono text-xs uppercase tracking-wider text-text-subtle">
                        Technologies
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span key={technology} className="tag">
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      View live project
                      <ArrowUpRight size={16} />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline"
                    >
                      <Code2 size={16} />
                      Source code
                    </a>
                  </div>
                </div>
              </div>
            </m.article>
          ))}
        </m.div>
      </div>
    </section>
  );
}

export default SelectedWorks;