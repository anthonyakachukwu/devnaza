import { m, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiDevdotto } from "react-icons/si";

const footerContainerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const footerItemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 18,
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

const currentYear = new Date().getFullYear();

const footerLinks = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
    { label: "Approach", href: "#approach" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
];

const socialLinks = [
    {
        label: "GitHub",
        href: "https://github.com/AnthonyAkachukwu",
        icon: FaGithub,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/anthony-akachukwu/",
        icon: FaLinkedin,
    },
    {
        label: "DEV Community",
        href: "https://dev.to/anthonyakachukwu",
        icon: SiDevdotto,
    },
    {
        label: "Email",
        href: "mailto:simplyanthony007@gmail.com",
        icon: Mail,
    },
];

function Footer() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <footer className="border-t border-border-soft bg-bg-soft">
            <div className="container">
                {/* Main footer content */}
                <m.div
                    variants={
                        shouldReduceMotion ? undefined : footerContainerVariants
                    }
                    initial={shouldReduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className="grid gap-12 py-14 md:grid-cols-[1.3fr_0.7fr] md:py-20"
                >
                    {/* Brand and closing message */}

                    <m.div variants={shouldReduceMotion ? undefined : footerItemVariants} className="max-w-md">
                        {/* Brand */}
                        <a
                            href="#home"
                            aria-label="Dev. Naza. - Back to home"
                            className="inline-flex items-center"
                        >
                            <img
                                src="/logo.svg"
                                alt=""
                                aria-hidden="true"
                                className="w-48 max-w-full object-contain"
                            />
                        </a>

                        {/* Main message */}
                        <h2 className="mt-8  max-w-md font-display text-4xl font-semibold leading-[1.12] tracking-tight text-text md:text-5xl">
                            Building thoughtful
                            <span className="block text-accent">
                                digital experiences.
                            </span>
                        </h2>

                        {/* Supporting description */}
                        <p className="mt-5 max-w-sm text-sm leading-7 text-text-muted">
                            Frontend Engineer focused on React, Next.js, TypeScript,
                            and creating useful, well-crafted web experiences.
                        </p>

                        {/* Call to action */}
                        <a
                            href="mailto:simplyanthony007@gmail.com"
                            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                        >
                            Let's connect
                            <ArrowUpRight size={16} />
                        </a>
                    </m.div>


                    {/* Navigation and social links */}
                    <m.div
                        variants={footerItemVariants}
                        className="grid grid-cols-2 gap-8"
                    >
                        <div>
                            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-text-subtle">
                                Explore
                            </h3>

                            <ul className="mt-5 flex flex-col gap-4">
                                {footerLinks.map((link) => (
                                    <li key={link.href}>
                                        <a
                                            href={link.href}
                                            className="footer-link text-sm"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-text-subtle">
                                Find me
                            </h3>

                            <ul className="mt-5 flex flex-col gap-4">
                                {socialLinks.map((link) => {
                                    const Icon = link.icon;

                                    return (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                target={link.label === "Email" ? undefined : "_blank"}
                                                rel={
                                                    link.label === "Email"
                                                        ? undefined
                                                        : "noopener noreferrer"
                                                }
                                                className="footer-link inline-flex items-center gap-2 text-sm"
                                            >
                                                <Icon size={15} />
                                                {link.label}
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </m.div>
                </m.div>

                {/* Footer bottom */}
                <m.div
                    variants={shouldReduceMotion ? undefined : footerItemVariants}
                    initial={shouldReduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.8 }}
                    className="flex flex-col gap-4 border-t border-border-soft py-6 sm:flex-row sm:items-center sm:justify-between"
                >
                    <p className="text-xs text-text-subtle">
                        © {currentYear} Anthony Akachukwu. All rights reserved.
                    </p>

                    <a
                        href="#home"
                        className="inline-flex items-center gap-2 text-xs font-medium text-text-muted transition-colors hover:text-accent"
                    >
                        Back to top
                        <ArrowUp size={14} />
                    </a>
                </m.div>
            </div>
        </footer>
    );
}

export default Footer;
