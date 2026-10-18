// TechMarquee.jsx
"use client";
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from "motion/react";
import { useRef } from "react";

// Wraps a value into a range — e.g. wrap(-50, 0, -60) => -10.
// Used so the marquee's x position loops seamlessly instead of drifting forever.
function wrap(min, max, v) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

function MarqueeRow({ words, baseVelocity = 3, className = "" }) {
  const baseX = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  // Repeat the content 4x so the loop point is invisible regardless of
  // viewport width, then wrap position between -25% and 0% (one quarter
  // of the total repeated width) to loop seamlessly forever.
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  const directionFactor = useRef(1);

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    // Scrolling down speeds the row up in its current direction;
    // scrolling up reverses it — this is the "scroll effect" layer
    // sitting on top of the constant idle drift.
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="inline-flex whitespace-nowrap" style={{ x }}>
        {Array.from({ length: 4 }).map((_, repeatIndex) => (
          <span key={repeatIndex} className="inline-flex items-center">
            {words.map((word, i) => (
              <span key={i} className="inline-flex items-center">
                <span className="mx-4 text-3xl py-2 font-bold font-pm text-foreground sm:mx-6 sm:text-4xl md:text-6xl">
                  {word}
                </span>
                <span className="h-px w-8 bg-foreground/60 sm:w-12" />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function TechMarquee() {
  const rowOne = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Flutter",
    "FastAPI",
    "Go",
    "Laravel",
    "Shopify",
  ];
  const rowTwo = [
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Docker",
    "AWS",
    "Firebase",
    "Git",
    "GitHub",
    "Postman",
    "Expo",
  ];

  return (
    <section id="skills" className="w-full overflow-hidden bg-background transition-colors duration-300 py-10 sm:py-14">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="mb-6 text-center text-sm italic font-ter font-semibold text-foreground/50 sm:mb-10"
      >
        Tools I reach for daily
      </motion.p>

      <div className="flex flex-col">
        <MarqueeRow words={rowOne} baseVelocity={0.7} />
        <MarqueeRow words={rowTwo} baseVelocity={-0.7} />
      </div>
    </section>
  );
}