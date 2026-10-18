"use client";
import { motion, useReducedMotion, useInView } from "motion/react";
import { useRef, useState, useCallback } from "react";
import { stats, hollowText } from "./constants";
import { container, fadeUp, slideInLeft } from "./animations";

const DIGIT_HEIGHT = 38; // px — must match the font-size/line-height of one digit
const LOOP_COUNT_INITIAL = 3; // how many full 0-9 cycles to spin through on first reveal
const LOOP_COUNT_REROLL = 2; // fewer loops on hover re-roll, feels snappier

function DigitReel({ digit, delay = 0, spinToken = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  const loops = spinToken === 0 ? LOOP_COUNT_INITIAL : LOOP_COUNT_REROLL;
  const targetY = -(loops * 10 + digit) * DIGIT_HEIGHT;

  const totalDigitsInStrip = loops * 10 + 10;
  const stripDigits = Array.from({ length: totalDigitsInStrip }, (_, i) => i % 10);

  return (
    <span
      className="relative inline-block overflow-hidden align-top"
      style={{ height: DIGIT_HEIGHT, width: "0.72em", marginRight: "-2px" }}
    >
      <motion.span
        key={spinToken}
        className="absolute left-0 top-0 flex flex-col items-center"
        initial={{ y: 0 }}
        animate={{ y: prefersReducedMotion ? -digit * DIGIT_HEIGHT : targetY }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: spinToken === 0 ? 2.2 : 1.6,
                delay,
                ease: [0.16, 1, 0.3, 1], // fast spin, gentle landing
              }
        }
      >
        {(prefersReducedMotion ? [digit] : stripDigits).map((d, i) => (
          <span
            key={i}
            style={{ height: DIGIT_HEIGHT }}
            className="flex items-center justify-center leading-none w-full relative left-0.5"
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function StaticCharacter({ char, className = "" }) {
  return (
    <span
      className="inline-flex items-center justify-center leading-none -top-2 relative left-0.5"
    >
      {char}
    </span>
  );
}

function OdometerNumber({ target, delayStart = 0, className = "", spinToken = 0, handleHoverStart }) {
  const targetStr = String(target);
  const characters = targetStr.split("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  // Check if a character is a digit
  const isDigit = (char) => /[0-9]/.test(char);

  return (
    <span ref={ref} className={className} onMouseEnter={handleHoverStart}>
      {isInView ? (
        characters.map((char, i) => {
          if (isDigit(char)) {
            const digit = parseInt(char, 10);
            return (
              <DigitReel
                key={i}
                digit={digit}
                delay={spinToken === 0 ? delayStart + i * 0.08 : i * 0.06}
                spinToken={spinToken}
              />
            );
          } else {
            // For non-digit characters (like '.', '+', '/', etc.)
            return (
              <StaticCharacter
                key={i}
                char={char}
                className="text-[var(--color-foreground)]/80 font-bold"
              />
            );
          }
        })
      ) : (
        characters.map((char, i) => {
          if (isDigit(char)) {
            return (
              <span
                key={i}
                className="inline-flex items-center justify-center"
                style={{ height: DIGIT_HEIGHT, width: "0.72em" }}
              >
                0
              </span>
            );
          } else {
            return (
              <StaticCharacter
                key={i}
                char={char}
                className="text-[var(--color-foreground)]/80 font-bold"
              />
            );
          }
        })
      )}
      <span className="sr-only">{targetStr}</span>
    </span>
  );
}

function StatRow({ stat, index, isSmall }) {
  const [spinToken, setSpinToken] = useState(0);

  const handleHoverStart = useCallback(() => {
    setSpinToken((t) => t + 1);
  }, []);

  return (
    <motion.div
      variants={isSmall ? fadeUp : slideInLeft}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex items-center gap-2 cursor-default"
    >
      <button
        className={`flex ![-webkit-text-stroke:0.5px_theme(colors.zinc.600)] shrink-0 items-center justify-center rounded-full md:text-4xl text-2xl font-wed font-bold whitespace-nowrap ${hollowText}`}
        aria-hidden="true"
      >
        <OdometerNumber
          target={stat.number}
          delayStart={0.3 + index * 0.15}
          handleHoverStart={handleHoverStart}
          spinToken={spinToken}
        />
      </button>
      <span className="max-w-12 md:text-xs text-[10px] relative font-pm -top-0.5 font-bold leading-tight text-zinc-600">
        {stat.label}
      </span>
    </motion.div>
  );
}

export function StatsSection({ size, isSmall }) {
  return (
    <motion.div
      key={`stats-${size}`}
      variants={container}
      initial="hidden"
      animate="show"
      className="order-2  flex justify-center gap-2 lg:order-1 lg:flex-col lg:justify-center lg:gap-8"
    >
      {stats.map((stat, index) => (
        <StatRow key={stat.label} stat={stat} index={index} isSmall={isSmall} />
      ))}
    </motion.div>
  );
}