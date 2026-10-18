"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ProjectsSection } from "./ProjectsSection";
import { EducationJourney } from "./EducationJourney";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Owns dark mode for the entire "dark journey": Projects (horizontal
 * scroll) straight into Education (vertical scrollytelling timeline).
 * One ScrollTrigger spanning the full wrapper height means the theme
 * flips exactly once on the way in and once on the way out — no risk
 * of the two child sections' boundaries disagreeing by a frame and
 * causing a light flash between them.
 */
export function DarkJourneySection() {
  const wrapperRef = useRef(null);

  useGSAP(
    () => {
      const setDark = () =>
        document.documentElement.setAttribute("data-theme", "dark");
      const setLight = () =>
        document.documentElement.removeAttribute("data-theme");

      ScrollTrigger.create({
        id: "dark-journey-theme",
        trigger: wrapperRef.current,
        start: "top top",
        end: "bottom bottom+=200px",
        onEnter: setDark,
        onEnterBack: setDark,
        onLeave: setLight,
        onLeaveBack: setLight,
      });
    },
    { scope: wrapperRef }
  );

  return (
    <div ref={wrapperRef} className="relative">
      <ProjectsSection />
      <div className="pt-44 sm:pt-100">
        <EducationJourney />
      </div>
    </div>
  );
}