"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

/**
 * ClickBurst
 * ------------------------------------------------------------------
 * Renders a small burst of black lines ("firework") from wherever
 * the user clicks — anywhere on the page.
 *
 * Usage: mount this ONCE, globally, e.g. in app/layout.tsx:
 *
 *   import ClickBurst from "@/components/ClickBurst";
 *   ...
 *   <body>
 *     {children}
 *     <ClickBurst />
 *   </body>
 *
 * Install: npm install motion
 * ------------------------------------------------------------------
 */

const LINE_COUNT = 6; // number of lines per burst
const LINE_LENGTH = 12; // px
const TRAVEL_DISTANCE = 40; // px, how far lines fly out

export default function ClickBurst() {
  const [bursts, setBursts] = useState([]);

  const handleClick = useCallback((e) => {
    const id = Date.now() + Math.random();
    setBursts((prev) => [...prev, { id, x: e.clientX-4, y: e.clientY-2 }]);

    // clean up after the animation finishes
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 500);
  }, []);

  useEffect(() => {
    window.addEventListener("mousedown", handleClick);
    return () => window.removeEventListener("mousedown", handleClick);
  }, [handleClick]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden>
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{
              position: "fixed",
              left: burst.x,
              top: burst.y,
              width: 0,
              height: 0,
            }}
          >
            {Array.from({ length: LINE_COUNT }).map((_, i) => {
              const angle = (360 / LINE_COUNT) * i;
              const color = `hsl(${Math.random() * 360}, 100%, 50%)`; // random color for each line
              return (
                <motion.span
                  key={i}
                  initial={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scaleY: 1,
                  }}
                  animate={{
                    opacity: 0,
                    x: Math.cos((angle * Math.PI) / 180) * TRAVEL_DISTANCE,
                    y: Math.sin((angle * Math.PI) / 180) * TRAVEL_DISTANCE,
                    scaleY: 0.4,
                  }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 2,
                    height: LINE_LENGTH,
                    background: color,
                    borderRadius: 2,
                    transformOrigin: "center top",
                    rotate: `${angle + 90}deg`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}