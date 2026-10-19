"use client";
import { motion, useReducedMotion } from "motion/react";
import { useState, useEffect, useRef, useCallback } from "react";
import { hollowText } from "./constants";
import { container, fadeUp, fadeUpInstant, zoomOut } from "./animations";

function ScrollingText({
  texts = ["FULL STACK DEVELOPER", "UI/UX DESIGNER", "CREATIVE CODER"],
  delay = 3000,
  className = "",
}) {
  const [displayText, setDisplayText] = useState(texts[0]);
  const [isClient, setIsClient] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % texts.length;
      setDisplayText(texts[indexRef.current]);
    }, delay);

    return () => clearInterval(interval);
  }, [texts, delay]);

  const characters = displayText.split("");

  const getRandomOffset = (index, seed) => {
    const hash = (index * 9301 + 49297) % 233280;
    return (hash / 233280) * 100 - 50;
  };

  return (
    <span className={`inline-block ${className}`}>
      {characters.map((char, index) => {
        if (char === " ") {
          return <span key={index}>&nbsp;</span>;
        }

        const yOffset = isClient 
          ? Math.random() * 60 - 30 
          : getRandomOffset(index, 1) * 0.6;
        
        const rotateXOffset = isClient
          ? Math.random() * 90 - 45
          : getRandomOffset(index, 2) * 0.9;

        const exitYOffset = isClient
          ? Math.random() * 80 - 40
          : getRandomOffset(index, 3) * 0.8;

        const exitRotateXOffset = isClient
          ? Math.random() * 90 - 45
          : getRandomOffset(index, 4) * 0.9;

        return (
          <motion.span
            key={`${displayText}-${index}`}
            className="inline-block"
            initial={{
              opacity: 0,
              y: yOffset,
              rotateX: rotateXOffset,
            }}
            animate={{
              opacity: 1,
              y: 0,
              rotateX: 0,
            }}
            exit={{
              opacity: 0,
              y: exitYOffset,
              rotateX: exitRotateXOffset,
            }}
            transition={{
              duration: 0.4,
              delay: index * 0.05,
              type: "spring",
              stiffness: 300,
              damping: 15,
            }}
            whileHover={{
              y: -8,
              transition: { type: "spring", stiffness: 300, damping: 15 },
            }}
            whileTap={{
              y: 5,
              transition: { type: "spring", stiffness: 400, damping: 15 },
            }}
          >
            {char}
          </motion.span>
        );
      })}
    </span>
  );
}

function AnimatedText({ text, className = "", mouseFollow = false, dragging = false }) {
  const characters = text.split("");
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const elementRef = useRef(null);
  const rafId = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = useCallback((e) => {
    if (!elementRef.current) return;
    if (rafId.current) cancelAnimationFrame(rafId.current);

    rafId.current = requestAnimationFrame(() => {
      const rect = elementRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const clamp = (val, max) => Math.max(-max, Math.min(max, val));

      setMouse({
        x: clamp((e.clientX - centerX) / 15, 30),
        y: clamp((e.clientY - centerY) / 15, 30),
      });
    });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    setMouse({ x: 0, y: 0 });
  }, []);

  useEffect(() => {
    if (!mouseFollow || prefersReducedMotion) return;
    
    // Only add listener when hovering
    if (isHovering) {
      window.addEventListener("mousemove", handleMouseMove);
    } else {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [mouseFollow, prefersReducedMotion, handleMouseMove, isHovering]);

  return (
    <motion.span
      ref={elementRef}
      className={`inline-block ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={mouseFollow && isHovering ? { x: mouse.x, y: mouse.y } : { x: 0, y: 0 }}
      transition={mouseFollow ? { type: "spring", stiffness: 150, damping: 15 } : {}}
    >
      {characters.map((char, index) => {
        if (char === " ") {
          return <span key={index}>&nbsp;</span>;
        }

        return (
          <motion.span
            key={index}
            className="inline-block"
            whileHover={dragging ? {} : {
              y: -8,
              transition: { type: "spring", duration: 0.1, stiffness: 400, damping: 10 },
            }}
            whileTap={dragging ? {} : {
              y: 5,
              transition: { type: "spring", stiffness: 400, damping: 15 },
            }}
            drag={dragging}
            dragSnapToOrigin={true}
            dragElastic={0.7}
            whileDrag={{ scale: 1.1 }}
          >
            {char}
          </motion.span>
        );
      })}
    </motion.span>
  );
}

function AvailabilityBadge() {
  return (
    <motion.button
      variants={zoomOut}
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-zinc-600 neo-button"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
      </span>
      Available for work
    </motion.button>
  );
}

export function HeadlineSection() {
  const scrollingTexts = [
    "FULL STACK ENGINEER",
    "FLUTTER DEVELOPER",
    "SHOPIFY DEVELOPER",
    "BACKEND ENGINEER",
    "OPEN TO WORK",
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="order-1 flex flex-col items-center gap-6 overflow-visible text-center lg:order-2 sm:gap-8"
    >
      {/* <AvailabilityBadge /> */}

      <motion.p
        variants={fadeUp}
        className={`text-lg sm:text-4xl font-extrabold font-wed tracking-wide ${hollowText} z-10`}
      >
        <AnimatedText text="Hi, I am" />
      </motion.p>

      <motion.h1
        variants={fadeUpInstant}
        className="hero-name relative z-0 select-none overflow-visible font-wed text-[5.5rem] font-black sm:text-[7.5rem] md:text-[11.5rem]"
      >
        <AnimatedText text="FAIZAN" mouseFollow={true} />
      </motion.h1>

      <motion.h2
        variants={fadeUp}
        className={`z-10 mt-1 text-2xl font-wed font-black tracking-wide sm:text-3xl md:text-4xl ${hollowText}`}
      >
        <ScrollingText texts={scrollingTexts} delay={4000} />
      </motion.h2>

      <motion.p
        variants={fadeUp}
        className="hero-lede mt-2 max-w-md text-sm font-ter font-semibold text-foreground/55 sm:text-base"
      >
        Software Engineer at Strug Inc. Fewer steps, fewer surprises, more ships —
        React, Next.js, Node.js, and Flutter from Karachi, Pakistan.
      </motion.p>
    </motion.div>
  );
}