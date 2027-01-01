
import { ArrowDown, ArrowUpRight, Code2 } from "lucide-react";
import Button from "../components/ui/Button";
import SectionLabel from "../components/ui/SectionLabel";
import { m, useReducedMotion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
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

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="hero section"
      aria-labelledby="hero-heading"
    >
      <div className="container hero-content">
        <m.div
          variants={shouldReduceMotion ? undefined : itemVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
        >
          <SectionLabel>Frontend Engineer · Nigeria</SectionLabel>
        </m.div>
        <div className="mt-8 grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">

          {/* Introduction */}
          <m.div
            variants={containerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
          >

            <m.h1
              variants={itemVariants}
              id="hero-heading"
              className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.08] tracking-tight text-text sm:text-6xl lg:text-7xl"
            >
              Building the web,
              <br />
              with <span className="text-accent">intention.</span>
            </m.h1>

            <m.p
              variants={itemVariants}
              className="mt-8 max-w-2xl text-base leading-8 text-text-muted md:mt-10"
            >
              I'm Anthony Akachukwu — a frontend engineer focused on
              building responsive, performant and thoughtfully crafted
              digital experiences with React, Next.js and TypeScript.
            </m.p>

            <m.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-base leading-relaxed text-muted"
            >
              I enjoy turning complex requirements into clear user
              experiences, maintainable components and reliable
              digital products.
            </m.p>

            {/* Calls to action */}
            <m.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button href="#work">
                Explore my work
                <ArrowUpRight size={17} />
              </Button>

              <Button href="#contact" variant="outline">
                Get in touch
              </Button>
            </m.div>

            {/* Current focus */}
            <m.div
              variants={itemVariants}
              className="mt-14 border-t border-border-soft pt-6"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-subtle">
                Current focus
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                <span>React</span>
                <span>Next.js</span>
                <span>TypeScript</span>
                <span>Full-stack development</span>
              </div>
            </m.div>
          </m.div>

          {/* Identity terminal */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              delay: shouldReduceMotion ? 0 : 0.45,
              ease: "easeOut",
            }}
          >
            <div className="terminal">
              {/* Terminal header */}
              <div className="terminal-header">
                <span className="terminal-dot" />
                <span className="terminal-dot" />
                <span className="terminal-dot" />

                <span className="ml-auto text-xs text-subtle">
                  anthony.ts
                </span>
              </div>

              {/* Terminal content */}
              <div className="terminal-body">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface">
                    <Code2 size={22} className="text-accent" />
                  </div>

                  <div>
                    <p className="font-display text-base font-semibold text-foreground">
                      Anthony Akachukwu
                    </p>
                    <p className="text-xs text-muted">
                      Frontend Engineer
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-accent">const</span>{" "}
                    <span className="text-foreground">focus</span>{" "}
                    = {"{"}
                    <div className="pl-5">
                      <p>
                        <span className="text-muted">experience:</span>{" "}
                        <span className="text-accent">"user-first"</span>,
                      </p>
                      <p>
                        <span className="text-muted">performance:</span>{" "}
                        <span className="text-accent">"intentional"</span>,
                      </p>
                      <p>
                        <span className="text-muted">architecture:</span>{" "}
                        <span className="text-accent">"maintainable"</span>
                      </p>
                    </div>
                    {"}"}
                  </div>

                  <div>
                    <span className="text-accent">const</span>{" "}
                    <span className="text-foreground">mindset</span>{" "}
                    = <span className="text-accent">"always learning"</span>;
                  </div>
                </div>

                <div className="my-8 border-t border-border-soft" />

                <p className="font-display text-lg font-medium text-foreground">
                  Thoughtful code.
                  <br />
                  Useful products.
                </p>

                <div className="mt-8 flex items-center gap-3 rounded-md border border-border-soft bg-background-soft p-4">
                  <span
                    className={`aspect-square h-2 w-2 rounded-full bg-accent ${shouldReduceMotion ? "" : "animate-pulse"
                      }`}
                  />

                  <span className="text-xs text-muted">
                    Open to meaningful engineering opportunities
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative caption */}
            <div className="mt-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-subtle">
              <span>Building with purpose</span>
              <span>01 / 08</span>
            </div>
          </m.div>
        </div>

        {/* Scroll indicator */}
        <m.a
          href="#work"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            delay: shouldReduceMotion ? 0 : 0.9,
          }}
          className="mt-20 hidden w-fit items-center gap-3 text-xs text-muted transition-colors hover:text-accent md:flex"
        >
          <ArrowDown
            size={15}
            className={shouldReduceMotion ? "" : "animate-bounce"}
          />
          Scroll to explore
        </m.a>
      </div>
    </section >
  );
}

export default Hero;
