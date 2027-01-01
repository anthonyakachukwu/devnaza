import { m, useReducedMotion, type Variants } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Mail,
  Send,
} from "lucide-react";

import SectionLabel from "../components/ui/SectionLabel";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SiDevdotto } from "react-icons/si";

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

const slideLeftVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const slideRightVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 24,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const linkVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

type FormStatus = "idle" | "sending" | "success" | "error";

function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = formRef.current;
    if (!form || status === "sending") return;

    // Honeypot: people never see this field, so a value means a bot.
    if (new FormData(form).get("referral_code")) {
      form.reset();
      setStatus("success");
      return;
    }

    // Trim first, so spaces alone fail the "required" check.
    form
      .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")
      .forEach((field) => {
        field.value = field.value.trim();
      });
    if (!form.reportValidity()) return;

    setStatus("sending");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const contactLinks = [
    {
      label: "Email",
      value: "simplyanthony007@gmail.com",
      href: "mailto:simplyanthony007@gmail.com",
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: "Connect professionally",
      href: "https://www.linkedin.com/in/anthony-akachukwu/",
      icon: FaLinkedin,
    },
    {
      label: "GitHub",
      value: "Explore my projects",
      href: "https://github.com/AnthonyAkachukwu",
      icon: FaGithub,
    },
    {
      label: "DEV Community",
      value: "Connect with me",
      href: "https://dev.to/anthonyakachukwu",
      icon: SiDevdotto,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <m.div
          className="mb-12"
          variants={shouldReduceMotion ? undefined : fadeUpVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <SectionLabel>Get in touch</SectionLabel>

          <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-text md:text-5xl">
            Have something in mind?
            <span className="block text-accent">Let's talk.</span>
          </h2>

          {/* <p className="mt-5 max-w-xl text-sm leading-7 text-text-muted">
            Whether it's a software engineering opportunity, a project
            collaboration, or an interesting idea, I'd be glad to hear from
            you.
          </p> */}
        </m.div>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Contact information */}
          <m.div
            variants={shouldReduceMotion ? undefined : slideLeftVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="font-display text-xl font-semibold text-text">
              Let's connect
            </h3>

            <p className="mt-3 max-w-sm text-sm leading-7 text-text-muted">
              Feel free to reach out through any of these channels. I'm always
              interested in meaningful conversations and opportunities.
            </p>

            <m.div
              variants={shouldReduceMotion ? undefined : staggerContainerVariants}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-8 flex flex-col gap-3"
            >
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <m.a
                    key={item.label}
                    variants={shouldReduceMotion ? undefined : linkVariants}
                    href={item.href}
                    target={item.label === "Email" ? undefined : "_blank"}
                    rel={
                      item.label === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="group flex items-center justify-between rounded-xl border border-border-soft bg-surface p-4 transition-colors duration-300 hover:border-accent/40"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Icon size={19} />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-text">
                          {item.label}
                        </p>
                        <p className="mt-1 text-xs text-text-muted">
                          {item.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-text-subtle transition-colors group-hover:text-accent"
                    />
                  </m.a>
                );
              })}
            </m.div>
          </m.div>

          {/* Contact form */}
          <m.div
            variants={shouldReduceMotion ? undefined : slideRightVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-xl border border-border bg-surface p-6 md:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-text">
              Send me a message
            </h3>

            <p className="mt-2 text-sm text-text-muted">
              Fill in the details below and I'll get back to you.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              onChange={() => {
                if (status !== "sending") setStatus("idle");
              }}
              className="mt-7 flex flex-col gap-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-text">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    autoComplete="name"
                    required
                    maxLength={100}
                    className="input w-full"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-text">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    autoComplete="email"
                    required
                    maxLength={254}
                    className="input w-full"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-text">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  required
                  maxLength={150}
                  className="input w-full"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-text">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  maxLength={5000}
                  className="textarea w-full resize-y"
                />
              </div>

              <input
                type="text"
                name="referral_code"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {status === "success" && (
                <p role="status" className="text-sm text-accent">
                  Your message has been sent successfully. Thanks for reaching
                  out!
                </p>
              )}

              {status === "error" && (
                <p role="alert" className="text-sm text-red-400">
                  Something went wrong while sending your message. Please try
                  again or contact me directly by email.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-primary inline-flex w-full items-center justify-center gap-2 sm:w-fit disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send message"}
                <Send size={16} />
              </button>
            </form>
          </m.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
