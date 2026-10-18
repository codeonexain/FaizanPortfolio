"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MILESTONES = [
  {
    years: "Foundations",
    title: "Programming &\nProblem Solving",
    note: "Where it started",
    detail:
      "Built a foundation in computing through coursework, contests, and hands-on projects across web, mobile, and systems.",
  },
  {
    years: "2025 — Present",
    title: "Industry &\nFreelance",
    note: "Shipping in production",
    detail:
      "Delivered Shopify storefronts, Flutter apps, and full-stack products with Veriton Tech, Orio Technologies, Halcon System, and Strug Inc Canada.",
  },
  {
    years: "In progress",
    title: "FAST NUCES\n(BSCS)",
    note: "Currently here",
    detail:
      "Pursuing BS in Computer Science at FAST NUCES while building production software — React, Next.js, Flutter, NestJS, and cloud backends.",
  },
];

const OUTRO_QUOTE = "Keep building.\nKeep getting sharper.";

export function EducationJourney() {
  const sectionRef = useRef(null);
  const circleRef = useRef(null);
  const circleInnerRef = useRef(null);
  const milestoneRefs = useRef([]);
  const outroRef = useRef(null);

  const [phase, setPhase] = useState("intro");

  useGSAP(
    () => {
      const section = sectionRef.current;
      const circle = circleRef.current;

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        })
        .fromTo(
          circle,
          { scale: 3.4 },
          { scale: 0.9, ease: "power2.out", duration: 1 }
        )
        .to(circle, { scale: 0.9, duration: MILESTONES.length * 1.4 })
        .to(circle, { scale: 4.6, ease: "power2.in", duration: 2 });

      milestoneRefs.current.forEach((el, i) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "center center",
          end: "bottom center",
          onEnter: () => setPhase(i),
          onEnterBack: () => setPhase(i),
        });
      });

      ScrollTrigger.create({
        trigger: milestoneRefs.current[0],
        start: "top bottom",
        end: "top center",
        onLeaveBack: () => setPhase("intro"),
      });

      ScrollTrigger.create({
        trigger: outroRef.current,
        start: "top center",
        end: "bottom bottom",
        onEnter: () => setPhase("outro"),
        onEnterBack: () => setPhase("outro"),
        onLeaveBack: () => setPhase(MILESTONES.length - 1),
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-background transition-colors duration-300"
      id="education"
    >
      <h2 className="pt-14 pb-10 text-center font-pm text-4xl font-semibold text-primary sm:text-5xl">
        Education Journey
      </h2>

      {/* vertical line */}
      <div className="pointer-events-none absolute left-1/2 top-40 bottom-0 w-px -translate-x-1/2 bg-foreground/15 " />

      {/* sticky playhead circle */}
      <div className="pointer-events-none sticky top-1/2 z-1 flex -translate-y-1/2 justify-center">
        <div
          ref={circleRef}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-white border-[0.5px] border-foreground/10 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
        >
          <div
            ref={circleInnerRef}
            className="flex items-center justify-center text-center px-2"
          >
            {phase === "intro" && (
              <span className="font-ter text-[8px] font-semibold text-neutral-800">
                Scroll the path
              </span>
            )}
            {typeof phase === "number" && (
              <span className="font-pm text-lg font-bold text-neutral-900">
                {phase + 1}
              </span>
            )}
            {phase === "outro" && (
              <span className=" font-ter text-[7px] relative top-1 text-neutral-800">
                {OUTRO_QUOTE}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* milestones */}
      <div className="-mt-20">
        {MILESTONES.map((m, i) => (
          <div
            key={m.years}
            ref={(el) => (milestoneRefs.current[i] = el)}
            className="flex min-h-screen items-end justify-center px-6 sm:px-[8vw] pb-24"
          >
            <div
              className={`w-full max-w-xs text-center sm:max-w-sm lg:bg-transparent bg-background/50 lg:text-left z-10 ${
                i % 2 === 0
                  ? "lg:translate-x-[80%]"
                  : "lg:-translate-x-[80%] lg:text-right"
              }`}
              style={{ opacity: phase === i ? 1 : 0.5 }}
            >
              <p className="mb-2 font-poppins sm:text-sm text-xs font-semibold tracking-wide text-primary">
                {m.years}
              </p>
              <h3 className="whitespace-pre-line font-pm text-xl font-bold leading-tight text-foreground sm:text-4xl">
                {m.title}
              </h3>
              <p className="mt-4 text-xs sm:text-sm font-semibold text-foreground/90">
                {m.note}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-foreground/60">{m.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* outro quote */}
      <div
        ref={outroRef}
        className="flex min-h-screen items-center justify-center "
      >
        {/* the sticky circle above holds the quote text once this block
            is centered — this div just reserves the scroll distance and
            acts as the trigger */}
      </div>
    </section>
  );
}