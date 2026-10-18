"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SiFlutter, SiNextdotjs, SiShopify, SiNodedotjs } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SERVICES = [
  {
    title: "Android / Flutter Development",
    description:
      "High-performance Flutter apps with smooth UI, responsive layouts, and Firebase-powered auth and realtime data.",
    stack: "Flutter · Firebase · Mobile",
    tag: "Mobile",
    icon: SiFlutter,
    color: "#02569B",
  },
  {
    title: "Web Development",
    description:
      "Modern responsive sites and apps with React, Next.js, TypeScript — clean design and fast performance across devices.",
    stack: "React · Next.js · TypeScript",
    tag: "Web",
    icon: SiNextdotjs,
    color: "#111111",
  },
  {
    title: "Shopify Development",
    description:
      "Custom Shopify storefronts — Liquid themes, product merchandising, and conversion-focused shopping flows for live brands.",
    stack: "Shopify · Liquid · Commerce",
    tag: "Shopify",
    icon: SiShopify,
    color: "#7AB55C",
  },
  {
    title: "Backend Development",
    description:
      "Secure, scalable backends with Node.js, NestJS, and FastAPI — REST APIs, auth, and databases for production apps.",
    stack: "Node.js · NestJS · FastAPI",
    tag: "Backend",
    icon: SiNodedotjs,
    color: "#339933",
  },
];

export function ServicesSection() {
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
          id: "services-horizontal",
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
    },
    { scope: pinRef }
  );

  return (
    <>
      <section
        id="services"
        className="relative flex min-h-screen items-center bg-background px-[6vw] transition-colors duration-300"
      >
        <div className="grid w-full items-center gap-16 md:grid-cols-2">
          <div>
            <p className="mb-3 font-poppins text-sm text-foreground/50">
              Services
            </p>
            <h2 className="font-pm text-6xl font-semibold leading-[1.05] text-foreground md:text-7xl">
              What I can
              <br />
              ship for you.
            </h2>
            <p className="mt-8 max-w-sm font-poppins text-foreground/60">
              From Flutter apps and Shopify storefronts to full-stack web and
              API backends — production-ready, not prototypes that die in
              staging.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <CircularBadge ringRef={ringRef} />
          </div>
        </div>
      </section>

      <section
        ref={pinRef}
        className="services-pin relative h-screen overflow-hidden bg-background transition-colors duration-300"
      >
        <div
          ref={trackRef}
          className="services-track flex h-full w-max items-center gap-10 px-[8vw] pl-[40vw] md:pl-[50vw] pr-[40vw] md:pr-[50vw]"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("contact");
              if (!el) return;
              const navbar = document.querySelector("nav");
              const navbarHeight = navbar ? navbar.offsetHeight : 80;
              const top =
                el.getBoundingClientRect().top +
                window.pageYOffset -
                navbarHeight -
                10;
              window.scrollTo({ top, behavior: "smooth" });
              window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search
              );
            }}
            className="group font-pm flex h-[30vh] w-[15vw] max-w-[340px] shrink-0 rotate-180 flex-col items-center justify-center gap-6 border-4 border-foreground bg-transparent text-lg font-semibold text-foreground/80 transition-colors duration-300 [writing-mode:vertical-lr] hover:bg-foreground hover:text-background md:text-3xl lg:h-[70vh]"
          >
            Let&apos;s Work Together
          </a>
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
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <path
            id="servicesBadgeCirclePath"
            d="M 140,140 m -110,0 a 110,110 0 1,1 220,0 a 110,110 0 1,1 -220,0"
          />
        </defs>
        <text
          fill="var(--foreground)"
          fontSize="17"
          letterSpacing="2"
          className="font-poppins"
        >
          <textPath href="#servicesBadgeCirclePath" startOffset="0%">
            Services — Services — Services — Services — Services — Services —
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-pm text-4xl font-bold text-foreground">
          {SERVICES.length}
        </span>
        <span className="mt-2 font-poppins text-sm leading-snug text-foreground/60">
          ways to
          <br />
          ship with
          <br />
          me
        </span>
      </div>
    </div>
  );
}

function ServiceCard({ title, description, stack, tag, icon: Icon, color }) {
  return (
    <article className="group flex w-[85vw] max-w-[640px] shrink-0 flex-col gap-6 md:w-[46vw]">
      <div
        className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-foreground/10 transition-transform duration-500 group-hover:scale-[1.02]"
        style={{
          background: `linear-gradient(145deg, color-mix(in srgb, ${color} 18%, var(--background)), var(--background))`,
        }}
      >
        <div
          className="flex h-24 w-24 items-center justify-center rounded-3xl border border-foreground/10 bg-background shadow-sm md:h-28 md:w-28"
          style={{ color }}
        >
          <Icon className="h-12 w-12 md:h-14 md:w-14" aria-hidden />
        </div>
      </div>
      <div>
        <h3 className="font-pm text-2xl font-semibold text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-1 font-poppins text-sm text-foreground/60">{stack}</p>
        <p className="mt-3 max-w-lg font-poppins text-sm leading-relaxed text-foreground/65">
          {description}
        </p>
        <div className="mt-3 flex items-center gap-2 font-poppins text-sm text-foreground/80">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {tag}
        </div>
      </div>
    </article>
  );
}
