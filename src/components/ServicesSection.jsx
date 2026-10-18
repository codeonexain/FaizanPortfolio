"use client";

import { motion } from "motion/react";
import { SiFlutter, SiNextdotjs, SiShopify, SiNodedotjs } from "react-icons/si";
import {
  bounceCard,
  bounceUp,
  hoverLift,
  popIn,
  revealContainer,
  tapPress,
  viewportOnce,
} from "@/lib/motion";

const SERVICES = [
  {
    title: "Android / Flutter Development",
    description:
      "High-performance Flutter apps with smooth UI, responsive layouts, and Firebase-powered auth and realtime data.",
    icon: SiFlutter,
    color: "#02569B",
  },
  {
    title: "Web Development",
    description:
      "Modern responsive sites and apps with React, Next.js, TypeScript — clean design and fast performance across devices.",
    icon: SiNextdotjs,
    color: "#000000",
  },
  {
    title: "Shopify Development",
    description:
      "Custom Shopify storefronts — Liquid themes, product merchandising, and conversion-focused shopping flows for live brands.",
    icon: SiShopify,
    color: "#7AB55C",
  },
  {
    title: "Backend Development",
    description:
      "Secure, scalable backends with Node.js, NestJS, and FastAPI — REST APIs, auth, and databases for production apps.",
    icon: SiNodedotjs,
    color: "#339933",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-background px-6 py-20 transition-colors duration-300 sm:px-10 lg:px-20"
    >
      <motion.div
        className="mx-auto max-w-6xl"
        variants={revealContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <motion.p
          variants={bounceUp}
          className="mb-3 font-ter text-sm text-foreground/50"
        >
          Services
        </motion.p>
        <motion.h2
          id="services-heading"
          variants={bounceUp}
          className="font-pm text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl"
        >
          What I can ship for you.
        </motion.h2>
        <motion.p
          variants={bounceUp}
          className="mt-4 max-w-xl font-ter text-foreground/55"
        >
          From Flutter apps and Shopify storefronts to full-stack web and API
          backends — production-ready, not prototypes that die in staging.
        </motion.p>

        <motion.div
          variants={revealContainer}
          className="mt-12 grid gap-4 sm:grid-cols-2"
        >
          {SERVICES.map(({ title, description, icon: Icon, color }) => (
            <motion.article
              key={title}
              variants={bounceCard}
              whileHover={hoverLift}
              whileTap={tapPress}
              className="group rounded-2xl border border-foreground/10 bg-primary-light/35 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-primary-light/70"
            >
              <motion.div
                variants={popIn}
                className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-foreground/10 bg-background"
                style={{ color }}
              >
                <Icon className="h-6 w-6" aria-hidden />
              </motion.div>
              <h3 className="font-pm text-2xl font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-3 font-ter text-sm leading-relaxed text-foreground/60 sm:text-base">
                {description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
