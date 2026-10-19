"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function applySectionHeight(section, track) {
  if (!section || !track) return;
  const distance = Math.max(track.scrollWidth - window.innerWidth, 0);
  section.style.height = `${window.innerHeight + distance}px`;
}

/**
 * Horizontal scrub without ScrollTrigger `pin` (pin-spacers cause huge CLS).
 * Outer section height = viewport + track overflow; inner panel is `sticky`.
 */
export function useHorizontalScroll(id) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  // Reserve scroll height before paint so later sections don't jump
  useLayoutEffect(() => {
    applySectionHeight(sectionRef.current, trackRef.current);
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getDistance = () =>
        Math.max(track.scrollWidth - window.innerWidth, 0);

      const setSectionHeight = () => applySectionHeight(section, track);

      setSectionHeight();
      gsap.set(track, { x: 0 });

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          id,
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
          onRefreshInit: setSectionHeight,
        },
      });

      const refresh = () => {
        setSectionHeight();
        ScrollTrigger.refresh();
      };

      const imgs = Array.from(track.querySelectorAll("img"));
      imgs.forEach((img) => {
        if (!img.complete) {
          img.addEventListener("load", refresh, { once: true });
        }
      });

      window.addEventListener("resize", refresh);
      return () => window.removeEventListener("resize", refresh);
    },
    { scope: sectionRef, dependencies: [id] }
  );

  return { sectionRef, trackRef };
}
