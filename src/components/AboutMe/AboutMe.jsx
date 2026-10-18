"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, useMotionValue, useMotionTemplate } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";

const PROFILE_IMAGE = "/profilepic.png";
const IMAGE_RADIUS = 180;
const TEXT_RADIUS = 180;
const LABEL_RADIUS = 190;

function SpotlightText({ innerRef, maskImage, baseClassName, children, interactive }) {
  if (!interactive) {
    return (
      <p className={`${baseClassName} text-foreground/70`}>{children}</p>
    );
  }
  return (
    <div ref={innerRef} className="relative">
      <p className={`${baseClassName} text-foreground/40`}>{children}</p>
      <motion.p
        aria-hidden
        className={`${baseClassName} text-foreground absolute inset-0 pointer-events-none`}
        style={{ WebkitMaskImage: maskImage, maskImage }}
      >
        {children}
      </motion.p>
    </div>
  );
}

function SpotlightLabel({ innerRef, maskImage, children, interactive }) {
  if (!interactive) {
    return (
      <span className="inline-flex items-center gap-2 text-foreground/70">
        {children}
      </span>
    );
  }
  return (
    <span ref={innerRef} className="relative inline-flex items-center gap-2">
      <span className="inline-flex items-center gap-2 text-foreground/70">
        {children}
      </span>
      <motion.span
        aria-hidden
        className="absolute inset-0 inline-flex items-center gap-2 text-primary pointer-events-none"
        style={{ WebkitMaskImage: maskImage, maskImage }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function AboutMe() {
  const [hovering, setHovering] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setInteractive(mq.matches);
    const handler = (e) => setInteractive(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);
  const resumeRef = useRef(null);
  const projectsRef = useRef(null);

  const ringX = useMotionValue(0);
  const ringY = useMotionValue(0);
  const ringTransform = useMotionTemplate`translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;

  const imgX = useMotionValue(-9999);
  const imgY = useMotionValue(-9999);
  const imageMask = useMotionTemplate`radial-gradient(circle ${IMAGE_RADIUS}px at ${imgX}px ${imgY}px, black 100%, transparent 100%)`;

  const leftX = useMotionValue(-9999);
  const leftY = useMotionValue(-9999);
  const leftMask = useMotionTemplate`radial-gradient(circle ${TEXT_RADIUS}px at ${leftX}px ${leftY}px, black 100%, transparent 100%)`;

  const rightX = useMotionValue(-9999);
  const rightY = useMotionValue(-9999);
  const rightMask = useMotionTemplate`radial-gradient(circle ${TEXT_RADIUS}px at ${rightX}px ${rightY}px, black 100%, transparent 100%)`;

  const resumeX = useMotionValue(-9999);
  const resumeY = useMotionValue(-9999);
  const resumeMask = useMotionTemplate`radial-gradient(circle ${LABEL_RADIUS}px at ${resumeX}px ${resumeY}px, black 100%, transparent 100%)`;

  const projectsX = useMotionValue(-9999);
  const projectsY = useMotionValue(-9999);
  const projectsMask = useMotionTemplate`radial-gradient(circle ${LABEL_RADIUS}px at ${projectsX}px ${projectsY}px, black 100%, transparent 100%)`;

  function updateAll(clientX, clientY) {
    if (sectionRef.current) {
      const r = sectionRef.current.getBoundingClientRect();
      ringX.set(clientX - r.left);
      ringY.set(clientY - r.top);
    }
    if (portraitRef.current) {
      const r = portraitRef.current.getBoundingClientRect();
      imgX.set(clientX - r.left);
      imgY.set(clientY - r.top);
    }
    if (leftTextRef.current) {
      const r = leftTextRef.current.getBoundingClientRect();
      leftX.set(clientX - r.left);
      leftY.set(clientY - r.top);
    }
    if (rightTextRef.current) {
      const r = rightTextRef.current.getBoundingClientRect();
      rightX.set(clientX - r.left);
      rightY.set(clientY - r.top);
    }
    if (resumeRef.current) {
      const r = resumeRef.current.getBoundingClientRect();
      resumeX.set(clientX - r.left);
      resumeY.set(clientY - r.top);
    }
    if (projectsRef.current) {
      const r = projectsRef.current.getBoundingClientRect();
      projectsX.set(clientX - r.left);
      projectsY.set(clientY - r.top);
    }
  }

  const sectionInteractionProps = interactive
    ? {
        onMouseMove: (e) => updateAll(e.clientX, e.clientY),
        onMouseEnter: () => setHovering(true),
        onMouseLeave: () => setHovering(false),
      }
    : {};

  // Smooth scroll function (keeps URL free of #hash)
  const smoothScrollTo = useCallback((targetId) => {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    // Get navbar height
    const navbar = document.querySelector('nav');
    const navbarHeight = navbar ? navbar.offsetHeight : 80;
    
    // Calculate position with offset
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 10;
    
    // Smooth scroll
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth',
    });
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search
    );
  }, []);

  // Handle projects click with smooth scroll
  const handleProjectsClick = useCallback((e) => {
    e.preventDefault();
    smoothScrollTo('projects');
  }, [smoothScrollTo]);

  return (
    <section
      id="about"
      ref={sectionRef}
      {...sectionInteractionProps}
      className={`bg-background transition-colors duration-300 relative w-full py-16 sm:py-20 md:py-28 px-6 sm:px-8 md:px-12 lg:px-20 overflow-hidden mt-4 ${
        interactive ? "cursor-none" : ""
      }`}
    >
      {interactive && (
        <motion.div
          aria-hidden
          className="absolute top-0 left-0 rounded-full border-2 border-foreground/60 pointer-events-none z-10"
          style={{
            width: IMAGE_RADIUS * 2,
            height: IMAGE_RADIUS * 2,
            transform: ringTransform,
          }}
          animate={{ opacity: hovering ? 1 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        />
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-10 sm:gap-12 md:gap-6 items-center">
        <div className="flex py-4 sm:py-6 md:py-8 flex-col justify-between h-full gap-10 sm:gap-12 md:gap-16 order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div id="aeo-summary">
              <SpotlightText
                innerRef={leftTextRef}
                maskImage={leftMask}
                baseClassName="font-ter text-base text-justify md:text-lg leading-relaxed"
                interactive={interactive}
              >
                I&apos;m a{" "}
                <span className="font-semibold text-primary">BSCS</span> student at{" "}
                <span className="font-semibold text-primary">FAST NUCES</span>{" "}
                and a Full Stack Engineer building production web and mobile
                products at Strug Inc Canada. I ship Flutter apps, Shopify
                storefronts, multi-tenant SaaS backends, and zero-trust systems —
                over 20 projects so far.
              </SpotlightText>
            </div>
          </motion.div>

          <motion.a
            href="/resume.pdf"
            download
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative group inline-flex items-center gap-2 w-fit font-pm text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            <SpotlightLabel
              innerRef={resumeRef}
              maskImage={resumeMask}
              interactive={interactive}
            >
              <span>RESUME</span>
              <Download className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 transition-transform duration-300 group-hover:-translate-y-1" />
            </SpotlightLabel>
            <span className="h-1 w-full absolute bg-primary -bottom-1 left-0 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
          </motion.a>
        </div>

        <motion.div
          ref={portraitRef}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative order-1 md:order-2 mx-auto w-[200px] xs:w-[220px] sm:w-[260px] md:w-[320px] lg:w-[360px] aspect-[3/4]"
        >
          <Image
            src={PROFILE_IMAGE}
            alt="Portrait of Faizan Basheer"
            fill
            priority
            sizes="(max-width: 640px) 200px, (max-width: 768px) 260px, 360px"
            className="object-cover object-top grayscale"
            loading="eager"
          />

          {interactive && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                WebkitMaskImage: imageMask,
                maskImage: imageMask,
              }}
              animate={{ opacity: hovering ? 1 : 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <Image
                src={PROFILE_IMAGE}
                alt=""
                aria-hidden
                fill
                sizes="(max-width: 640px) 200px, (max-width: 768px) 260px, 360px"
                className="object-cover object-top"
                loading="eager"
              />
            </motion.div>
          )}
        </motion.div>

        <div className="flex pt-4 sm:pt-6 md:pt-8 flex-col justify-between h-full gap-10 sm:gap-12 md:gap-16 order-3">
          <motion.a
            href="/"
            onClick={handleProjectsClick}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group inline-flex items-center gap-2 w-fit self-start md:self-end font-pm text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            <SpotlightLabel
              innerRef={projectsRef}
              maskImage={projectsMask}
              interactive={interactive}
            >
              <span>PROJECTS</span>
              <ArrowUpRight className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </SpotlightLabel>
            <span className="h-1 w-full absolute bg-primary -bottom-1 left-0 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <SpotlightText
              innerRef={rightTextRef}
              maskImage={rightMask}
              baseClassName="font-ter text-base md:text-lg leading-relaxed text-justify"
              interactive={interactive}
            >
              I work in React and Next.js on the front, Node.js, NestJS, Laravel,
              and Go on the back, Flutter for mobile, and PostgreSQL, Docker, AWS,
              and Firebase in production. Open to{" "}
              <span className="font-semibold text-primary">freelance</span> and
              full-time work — let&apos;s build something that actually ships.
            </SpotlightText>
          </motion.div>
        </div>
      </div>
    </section>
  );
}