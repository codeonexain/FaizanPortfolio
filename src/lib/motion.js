/** Shared scroll-reveal motion — matches hero spring / bounce language. */

export const revealContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

/** Soft title / copy rise */
export const bounceUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 280, damping: 18, mass: 0.85 },
  },
};

/** Card pop — slightly overshoots, then settles */
export const bounceCard = {
  hidden: { opacity: 0, y: 56, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 16, mass: 0.9 },
  },
};

/** Icon / badge pop like hero zoomOut */
export const popIn = {
  hidden: { opacity: 0, scale: 0 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 320, damping: 14 },
  },
};

export const hoverLift = {
  y: -6,
  scale: 1.02,
  transition: { type: "spring", stiffness: 400, damping: 15 },
};

export const tapPress = {
  scale: 0.97,
  transition: { type: "spring", stiffness: 400, damping: 15 },
};

export const viewportOnce = { once: true, amount: 0.2 };
