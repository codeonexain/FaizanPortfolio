// Hero.jsx
"use client";

import { motion } from "motion/react";
import { useBreakpoint } from "@/hooks/UseBreakPoint";
import { stats, socials, hollowText } from "./constants";
import { container, fadeUp, slideInLeft, slideInRight } from "./animations";
import { StatsSection } from "./StatsSection";
import { HeadlineSection } from "./HeadlineSection";
import { SocialsSection } from "./SocialsSection";
import { DeviceMockup } from "./DeviceMockup";

export function GridPattern() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-20 opacity-[0.4]"
      style={{
        backgroundImage:
          "radial-gradient(circle, theme(colors.zinc.300) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    />
  );
}

function FloatingBadge({ label, className, delay = 0 }) {
  return (
    <motion.div
      className={`absolute rounded-full border border-zinc-200 bg-white/70 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-zinc-600 shadow-sm ${className}`}
      whileTap={{ scale: 0.95, boxShadow: "0 0 0 0 rgba(0, 0, 0, 0)" }}
    >
      {label}
    </motion.div>
  );
}

export default function Hero() {
  const size = useBreakpoint();
  
  if (size === undefined) return null;
  const isSmall = size === "sm" || size === "md" ;

  return (
    <section className="relative w-full overflow-hidden bg-background text-foreground transition-colors duration-300 px-6 pt-16 pb-0 sm:px-10 lg:px-16 mt-16">
      <div className="mx-auto flex flex-col items-center">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_auto_1fr] min-h-[30rem]">
        {/* <FloatingBadge label="React" className="hidden lg:block top-24 left-30" delay={0} />
        <FloatingBadge label="Node.js" className="hidden lg:block top-1/2 right-28" delay={1.2} />
        <FloatingBadge label="TypeScript" className="hidden lg:block bottom-32 left-16" delay={2} /> */}
          {/* Stats */}
          <StatsSection size={size} isSmall={isSmall} />
          
          {/* Headline */}
          <HeadlineSection />
          
          {/* Socials */}
          <SocialsSection isSmall={isSmall} />
          
        </div>
        
        {/* Device Mockup */}
        <DeviceMockup />
      </div>
    </section>
  );
}