"use client";

import { useEffect, useState } from "react";

const MIN_LOADING_TIME = 1600;

export default function StartupGate({ children }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    const start = performance.now();

    const waitForFonts = document.fonts?.ready ?? Promise.resolve();
    const waitForWindowLoad =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) => {
            window.addEventListener("load", resolve, { once: true });
          });

    Promise.all([waitForFonts, waitForWindowLoad]).then(() => {
      const elapsed = performance.now() - start;
      const remaining = Math.max(MIN_LOADING_TIME - elapsed, 0);

      window.setTimeout(() => {
        if (mounted) {
          setIsReady(true);
        }
      }, remaining);
    });

    return () => {
      mounted = false;
    };
  }, []);

  if (!isReady) {
    return (
      <div
        aria-hidden
        className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      >
        <div className="flex flex-col items-center gap-5">
          <span className="font-pm text-sm uppercase tracking-[0.4em] text-foreground/70">
            Faizan Basheer
          </span>
          <div className="h-px w-24 overflow-hidden bg-foreground/10">
            <div className="h-full w-1/3 animate-[loadBar_1.1s_ease-in-out_infinite] bg-primary" />
          </div>
        </div>
      </div>
    );
  }

  return <div className="animate-[fadeIn_0.5s_ease-out]">{children}</div>;
}