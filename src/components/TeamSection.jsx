"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useHorizontalScroll } from "@/hooks/useHorizontalScroll";

const TEAM = [
  {
    name: "Syed Hur Ali Rizvi",
    role: "Full Stack Developer",
    focus: "MERN · Next.js · Shopify",
    blurb:
      "Builds modern, scalable apps end-to-end — from React storefronts to Node APIs — with a bias for shipping clean, production-ready product.",
    image: "/team/hur-ali.jpg",
    href: "https://www.linkedin.com/in/syed-hur-ali-rizvi/",
    linkLabel: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    name: "Laiba Khan",
    role: "Creative Technologist",
    focus: "Full-stack · Databases · Systems",
    blurb:
      "Bridges design and engineering — turning concepts into interactive systems. FAST NUCES CS student shipping Laravel apps, C# workflows, and data-heavy products with craft and clarity.",
    image: "/team/laiba-khan.jpg",
    href: "https://www.linkedin.com/in/laibakhan8/",
    linkLabel: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    name: "Sathsara",
    role: "Digital Reality Developer",
    focus: "Full-stack · Laravel · React",
    blurb:
      "Crafts modern web applications and digital experiences — clean architecture, sharp UX, and code that holds up beyond the demo.",
    image: "/team/sathsara.jpg",
    href: "https://github.com/sathsara-dev",
    linkLabel: "GitHub",
    icon: FaGithub,
  },
];

export function TeamSection() {
  const ringRef = useRef(null);
  const { sectionRef, trackRef } = useHorizontalScroll("team-horizontal");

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
        id="team"
        className="relative flex min-h-screen items-center bg-background px-[6vw] transition-colors duration-300"
      >
        <div className="grid w-full items-center gap-16 md:grid-cols-2">
          <div>
            <p className="mb-3 font-poppins text-sm text-foreground/50">
              Team
            </p>
            <h2 className="font-pm text-6xl font-semibold leading-[1.05] text-foreground md:text-7xl">
              People I
              <br />
              build with.
            </h2>
            <p className="mt-8 max-w-sm font-poppins text-foreground/60">
              Collaborators who care about craft — sharp engineers who help
              turn ideas into shipped product, not slide decks.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <CircularBadge ringRef={ringRef} />
          </div>
        </div>
      </section>

      <section
        ref={sectionRef}
        className="team-scroll relative min-h-[200vh] bg-background transition-colors duration-300"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <div
            ref={trackRef}
            className="team-track flex h-full w-max items-center gap-6 px-[6vw] pl-[28vw] pr-[28vw] will-change-transform md:gap-8 md:pl-[36vw] md:pr-[36vw]"
          >
            {TEAM.map((member) => (
              <TeamCard key={member.name} {...member} />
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
              Join the Crew
            </a>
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
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <path
            id="teamBadgeCirclePath"
            d="M 140,140 m -110,0 a 110,110 0 1,1 220,0 a 110,110 0 1,1 -220,0"
          />
        </defs>
        <text
          fill="var(--foreground)"
          fontSize="17"
          letterSpacing="2"
          className="font-poppins"
        >
          <textPath href="#teamBadgeCirclePath" startOffset="0%">
            Team — Team — Team — Team — Team — Team — Team — Team —
          </textPath>
        </text>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-pm text-4xl font-bold text-foreground">
          {TEAM.length}
        </span>
        <span className="mt-2 font-poppins text-sm leading-snug text-foreground/60">
          builders
          <br />
          in the
          <br />
          circle
        </span>
      </div>
    </div>
  );
}

function TeamCard({ name, role, focus, blurb, image, href, linkLabel, icon: Icon }) {
  return (
    <article className="group flex w-[68vw] max-w-[380px] shrink-0 flex-col gap-4 md:w-[28vw] md:max-w-[400px]">
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="relative block aspect-[4/5] overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/5"
      >
        <img
          src={image}
          alt={name}
          width={400}
          height={500}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          draggable={false}
        />
        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 bg-background/90 text-foreground backdrop-blur-sm transition-colors group-hover:bg-primary group-hover:text-background">
          <Icon className="h-4 w-4" aria-hidden />
          <span className="sr-only">{linkLabel}</span>
        </span>
      </a>
      <div>
        <h3 className="font-pm text-xl font-semibold text-foreground transition-colors group-hover:text-primary md:text-2xl">
          {name}
        </h3>
        <p className="mt-1 font-poppins text-sm text-foreground/60">{focus}</p>
        <p className="mt-2 line-clamp-3 max-w-md font-poppins text-sm leading-relaxed text-foreground/65">
          {blurb}
        </p>
        <div className="mt-2 flex items-center gap-2 font-poppins text-sm text-foreground/80">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {role}
        </div>
      </div>
    </article>
  );
}
