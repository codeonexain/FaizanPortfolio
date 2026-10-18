// ExperienceSection.jsx
"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// Edit freely — period / title / description map straight to the card layout.
const experiences = [
  {
    period: "June 2026 — Present",
    title: "Software Engineer",
    org: "Strug Inc Canada",
    description:
      "Full-stack e-commerce: AWS, APIs, cron/automation, CI supply-chain hardening, production reliability, and Agile collaboration across frontend, backend, QA, and product.",
  },
  {
    period: "March 2026 — May 2026",
    title: "Full Stack Developer",
    org: "Halcon System",
    description:
      "Led Smart DHA City Portal in Next.js with SSR/SEO and role-based features; built NestJS backend services for Crescent and API integration for real-time portal modules.",
  },
  {
    period: "September 2025 — Present",
    title: "Full Stack Developer",
    org: "Veriton Tech",
    description:
      "Shipped Shopify storefronts including The Clean Fuel Crew, Flutter and React/Next.js apps, REST APIs, and a PHP multi-tenant SaaS backend for client products.",
  },
  {
    period: "December 2025 — February 2026",
    title: "Flutter Developer",
    org: "Orio Technologies",
    description:
      "Built and launched the Order Management System on Google Play — inventory tracking, order workflows, and stability improvements on a legacy mobile codebase.",
  },
];

const N = experiences.length;
const EXIT_SEGMENTS = Math.max(N - 1, 1);

function ExperienceCard({ exp, index, scrollYProgress }) {
  const isLast = index === N - 1;

  const segStart = isLast ? 0 : index / EXIT_SEGMENTS;
  const segEnd = isLast ? 1 : (index + 1) / EXIT_SEGMENTS;

  const y = useTransform(
    scrollYProgress,
    [segStart, segEnd],
    isLast ? ["0%", "0%"] : ["0%", "-100%"]
  );
  const opacity = useTransform(
    scrollYProgress,
    isLast ? [0, 1] : [segStart, segStart + (segEnd - segStart) * 0.85, segEnd],
    isLast ? [1, 1] : [1, 1, 0.5]
  );

  const isEven = index % 2 === 0;
  const bg = isEven ? "bg-background transition-colors duration-300" : "bg-primary-light";

  return (
    <motion.div
      style={{ y, opacity, zIndex: N - index }}
      className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center sm:px-10 ${bg}`}
    >
      <span className="font-ter text-md font-semibold tracking-wide sm:text-lg text-primary -mb-4">
        {exp.period}
      </span>

      <h3 className="font-pm mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl text-foreground">
        {exp.title}
      </h3>

      {exp.org && (
        <p className="font-ter mt-4 text-sm font-semibold sm:text-base text-primary">
          {exp.org}
        </p>
      )}

      <p className="font-ter font-semibold mt-5 max-w-2xl text-sm leading-relaxed opacity-70 sm:text-base text-foreground">
        {exp.description}
      </p>
    </motion.div>
  );
}

export function ExperienceSection() {
  const wrapperRef = useRef(null);
  const introRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ["start end", "start start"],
  });

  const lineWidth = useTransform(introProgress, [0, 0.9, 1], ["300px", "3px", "3px"]);
  const lineHeight = useTransform(introProgress, [0, 0.9, 1], ["3px", "3px", "120px"]);

  return (
    <section id="experience" className="relative w-full bg-background transition-colors duration-300">
      <div
        className="relative top-30 flex min-h-[50vh] w-full flex-col items-center justify-start px-6 text-center mt-54"
        ref={introRef}
      >
        <span className="font-ter text-sm font-medium text-foreground/50">
          Experience
        </span>
        <h2 className="font-pm mt-2 text-4xl font-bold sm:text-6xl text-foreground">
          Built in the arena
        </h2>

        <motion.div
          style={{ width: lineWidth, height: lineHeight }}
          className="mx-auto mt-4 rounded-full bg-foreground"
        />
      </div>

      <div ref={wrapperRef} style={{ height: `${EXIT_SEGMENTS * 100}vh` }} className="relative w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {experiences.map((exp, i) => (
            <ExperienceCard key={`${exp.org}-${exp.period}`} exp={exp} index={i} scrollYProgress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}