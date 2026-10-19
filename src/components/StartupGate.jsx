"use client";

/**
 * Non-blocking splash: children always mount so LCP can paint.
 * Overlay fades out quickly and never waits on window.load.
 */
export default function StartupGate({ children }) {
  return children;
}
