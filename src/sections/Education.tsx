import { m, useReducedMotion, type Variants } from "framer-motion";
import { GraduationCap, CalendarDays, Award } from "lucide-react";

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

const cardVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 28,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            delay: 0.15,
            ease: "easeOut",
        },
    },
};

function Education() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section id="education" className="section">
            <div className="container">
                <m.div
                    variants={shouldReduceMotion ? undefined : contentVariants}
                    initial={shouldReduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                >
                    <SectionLabel>Academic background</SectionLabel>
                </m.div>
                <div className="mt-8 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <m.div>
                        <m.h2
                            variants={shouldReduceMotion ? undefined : contentVariants}
                            initial={shouldReduceMotion ? false : "hidden"}
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-text md:text-5xl">
                            A foundation in{" "}
                            <span className="text-accent">engineering.</span>
                        </m.h2>
                    </m.div>

                    <m.article
                        variants={shouldReduceMotion ? undefined : cardVariants}
                        initial={shouldReduceMotion ? false : "hidden"}
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="rounded-xl border border-border bg-surface p-6 md:p-8"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                                <GraduationCap size={24} strokeWidth={1.6} />
                            </div>

                            <span className="rounded-full border border-accent/25 bg-accent/6 px-3 py-1.5 text-xs font-medium text-accent">
                                Second Class Upper
                            </span>
                        </div>

                        <h3 className="mt-6 font-display text-xl font-semibold text-text md:text-2xl">
                            Bachelor's Degree in Electrical/Electronic Engineering
                        </h3>

                        <p className="mt-2 text-sm font-medium text-accent">
                            Federal University of Technology Owerri
                        </p>

                        <p className="mt-2 text-sm text-text-muted">
                            Specialisation in Electronics and Computer Engineering
                        </p>

                        <div className="my-7 h-px bg-border-soft" />

                        <div className="grid grid-cols-2 gap-5">
                            <div>
                                <div className="flex items-center gap-2 text-text-subtle">
                                    <Award size={15} />
                                    <span className="font-mono text-[10px] uppercase tracking-wider">
                                        Final CGPA
                                    </span>
                                </div>

                                <p className="mt-2 font-display text-3xl font-semibold text-text">
                                    3.74
                                    <span className="text-base text-text-muted"> / 5.00</span>
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center gap-2 text-text-subtle">
                                    <CalendarDays size={15} />
                                    <span className="font-mono text-[10px] uppercase tracking-wider">
                                        Graduation
                                    </span>
                                </div>

                                <p className="mt-2 font-display text-xl font-semibold text-text">
                                    October 2022
                                </p>
                            </div>
                        </div>
                    </m.article>
                </div>
            </div>
        </section>
    );
}

export default Education;
