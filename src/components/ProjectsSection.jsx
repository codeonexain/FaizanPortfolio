"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROJECTS } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProjectsSection() {
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const ringRef = useRef(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      const pin = pinRef.current;

      gsap.to(ringRef.current, {
        rotate: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
      });

      const getScrollDistance = () =>
        Math.max(track.scrollWidth - window.innerWidth, 0);

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          id: "projects-horizontal",
          trigger: pin,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const imgs = Array.from(track.querySelectorAll("img"));
      const refresh = () => ScrollTrigger.refresh();
      imgs.forEach((img) => {
        if (!img.complete) img.addEventListener("load", refresh, { once: true });
      });
      window.addEventListener("load", refresh);

      return () => window.removeEventListener("load", refresh);
    },
    { scope: pinRef }
  );

  return (
    <>
      {/* ===================== INTRO ===================== */}
      <section id="projects" className="relative flex min-h-screen items-center bg-background px-[6vw] transition-colors duration-300">
        <div className="grid w-full items-center gap-16 md:grid-cols-2">
          <div>
            <p className="mb-3 font-poppins text-sm text-foreground/50">
              Portfolio
            </p>
            <h2 className="font-pm text-6xl font-semibold leading-[1.05] text-foreground md:text-7xl">
              Consistency
              <br />
              compounds.
            </h2>
            <p className="mt-8 max-w-sm font-poppins text-foreground/60">
              Show up, ship, refine. Small steady improvements beat bursts of
              brilliance that never leave the draft folder.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <CircularBadge ringRef={ringRef} />
          </div>
        </div>
      </section>

      {/* ============ PINNED HORIZONTAL PROJECTS ============ */}
      <section
        ref={pinRef}
        className="projects-pin relative h-screen overflow-hidden bg-background transition-colors duration-300"
      >
        <div
          ref={trackRef}
          className="projects-track flex h-full w-max items-center gap-10 px-[8vw] pl-[40vw] md:pl-[50vw] pr-[40vw] md:pr-[50vw]"
        >
          {PROJECTS.map((p) => (
            <ProjectCard key={p.slug} {...p} />
          ))}
          <ProjectCard moreProjects={true} />
        </div>
      </section>
    </>
  );
}

function CircularBadge({ ringRef }) {
  return (
    <div className="relative h-[280px] w-[280px] shrink-0">
      <svg
        ref={ringRef}
        viewBox="0 0 280 280"
        className="circular-badge-ring absolute inset-0 h-full w-full"
      >
        <defs>
          <path
            id="badgeCirclePath"
            d="M 140,140 m -110,0 a 110,110 0 1,1 220,0 a 110,110 0 1,1 -220,0"
          />
        </defs>
        <text
          fill="var(--foreground)"
          fontSize="17"
          letterSpacing="2"
          className="font-poppins"
        >
          <textPath href="#badgeCirclePath" startOffset="0%">
            Portfolio — Portfolio — Portfolio — Portfolio — Portfolio — Portfolio —
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-pm text-4xl font-bold text-foreground">3+</span>
        <span className="mt-2 font-poppins text-sm leading-snug text-foreground/60">
          years of
          <br />
          programming
          <br />
          experience
        </span>
      </div>
    </div>
  );
}

function ProjectCard({ slug, title, stack, tag, image, moreProjects }) {
  return (
    moreProjects ? (
      <a
        href="https://github.com/fayzan101"
        target="_blank"
        className="group font-pm flex lg:h-[70vh] h-[30vh] [writing-mode:vertical-lr] md:text-3xl text-lg items-center justify-center rotate-180 w-[15vw] max-w-[340px] border-4 bg-transparent border-foreground shrink-0 flex-col gap-6 hover:bg-foreground transition-colors duration-300 text-foreground/80 hover:text-background font-semibold"
      >
        View More On Github 
      </a>
    ): (
    <Link
      href={`/projects/${slug}`}
      className="group flex w-[85vw] max-w-[640px] shrink-0 flex-col gap-6 md:w-[46vw]"
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white">
        <img
          src={image}
          alt={title}
          className="h-full w-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          draggable={false}
        />
      </div>
      <div>
        <h3 className="font-pm text-2xl font-semibold text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-1 font-poppins text-sm text-foreground/60">
          {stack}
        </p>
        <div className="mt-3 flex items-center gap-2 font-poppins text-sm text-foreground/80">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {tag}
        </div>
      </div>
    </Link>
    )
  );
}