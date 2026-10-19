"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { PROJECTS } from "@/lib/projects";
import { useHorizontalScroll } from "@/hooks/useHorizontalScroll";

export function ProjectsSection() {
  const ringRef = useRef(null);
  const { sectionRef, trackRef } = useHorizontalScroll("projects-horizontal");

  useGSAP(() => {
    gsap.to(ringRef.current, {
      rotate: 360,
      duration: 20,
      repeat: -1,
      ease: "none",
    });
  }, []);

  return (
    <>
      <section
        id="projects"
        className="relative flex min-h-screen items-center bg-background px-[6vw] transition-colors duration-300"
      >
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

      {/* Sticky horizontal scrub — height reserved in CSS/JS (no GSAP pin = less CLS) */}
      <section
        ref={sectionRef}
        className="projects-scroll relative min-h-[200vh] bg-background transition-colors duration-300"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <div
            ref={trackRef}
            className="projects-track flex h-full w-max items-center gap-8 px-[6vw] pl-[28vw] pr-[28vw] will-change-transform md:gap-10 md:pl-[36vw] md:pr-[36vw]"
          >
            {PROJECTS.map((p) => (
              <ProjectCard key={p.slug} {...p} />
            ))}
            <ProjectCard moreProjects />
          </div>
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
  return moreProjects ? (
    <a
      href="https://github.com/fayzan101"
      target="_blank"
      rel="noreferrer"
      className="group font-pm flex h-[30vh] w-[15vw] max-w-[340px] shrink-0 rotate-180 flex-col items-center justify-center gap-6 border-4 border-foreground bg-transparent text-lg font-semibold text-foreground/80 transition-colors duration-300 [writing-mode:vertical-lr] hover:bg-foreground hover:text-background md:text-3xl lg:h-[70vh]"
    >
      View More On Github
    </a>
  ) : (
    <Link
      href={`/projects/${slug}`}
      className="group flex w-[72vw] max-w-[520px] shrink-0 flex-col gap-5 md:w-[38vw]"
    >
      <div className="overflow-hidden rounded-2xl border border-foreground/10 bg-white">
        <img
          src={image}
          alt={title}
          width={1280}
          height={800}
          className="h-auto w-full object-contain object-left transition-transform duration-500 group-hover:scale-[1.02]"
          draggable={false}
        />
      </div>
      <div>
        <h3 className="font-pm text-2xl font-semibold text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-1 font-poppins text-sm text-foreground/60">{stack}</p>
        <div className="mt-3 flex items-center gap-2 font-poppins text-sm text-foreground/80">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {tag}
        </div>
      </div>
    </Link>
  );
}
