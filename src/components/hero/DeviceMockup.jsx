  "use client";
  import { motion, AnimatePresence } from "motion/react";
  import { useState, useEffect, useRef, useCallback } from "react";

  import { ArrowLeft, Check } from "lucide-react";
  import { stacks } from "./constants";

  const tabs = Object.keys(stacks);
  const AUTO_CYCLE_MS = 3500;
  const PAUSE_AFTER_CLICK_MS = 10000;

  function TrafficLights() {
    return (
      <div className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
      </div>
    );
  }

  function TabStrip({ activeTab, setActiveTab, layoutId }) {
    return (
      <div className="flex flex-wrap justify-center gap-1 rounded-md bg-[var(--color-hover-bg)] p-1 sm:gap-1.5 sm:text-xs text-[10px]! font-bold">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(i)}
            className="relative rounded px-2 py-1 text-[var(--color-foreground)]/70 transition-colors sm:px-2.5"
            style={{
              color: activeTab === i ? "var(--color-primary)" : undefined,
            }}
          >
            {activeTab === i && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded bg-[var(--color-background)] "
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative relative top-px">{tab}</span>
          </button>
        ))}
      </div>
    );
  }

  /** Header shown in the title bar — either the tab switcher, or a back button when a detail page is open */
  function ScreenHeader({ detailOpen, onBack, activeTab, setActiveTab, layoutId, category }) {
    if (detailOpen) {
      return (
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-[var(--color-foreground)]/70 transition-colors group"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-all duration-300 group-hover:-translate-x-1 -top-[1px] relative" />
          Back to {category}
        </button>
      );
    }
    return (
      <TabStrip activeTab={activeTab} setActiveTab={setActiveTab} layoutId={layoutId} />
    );
  }

  function TechGrid({ items, compact, onSelect }) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`grid gap-3 p-4 ${compact ? "grid-cols-2" : "grid-cols-3 sm:grid-cols-4"}`}
      >
        {items.map((item, i) => {
          const { icon: Icon, label, color } = item;
          return (
            <motion.button
              key={label}
              type="button"
              onClick={() => onSelect(item)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                scale: 1.05,
                transition: { type: "spring", stiffness: 400, damping: 15, duration: 0.1 },
              }}
              whileTap={{
                scale: 0.95,
                transition: { type: "spring", stiffness: 400, damping: 15, duration: 0.1 },
              }}
              className="group flex flex-col items-center justify-center gap-1.5 rounded-lg border border-[var(--color-primary-light)]/30 bg-[var(--color-background)] p-2.5 md:h-22 h-24 shadow-sm"
            >
              <Icon className="h-6 w-6 sm:h-7 sm:w-7" style={{ color }} />
              <span className="text-[9px] font-semibold relative top-1 text-[var(--color-foreground)]/70 sm:text-[14px]">
                {label}
              </span>
            </motion.button>
          );
        })}
      </motion.div>
    );
  }

  /** Full-page detail view for a single technology */
  function TechDetail({ tech, compact }) {
    const { icon: Icon, label, color, description, highlights, category } = tech;

    return (
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -24 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`flex h-full flex-col overflow-y-auto ${compact ? "p-4" : "p-6"}`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center justify-center rounded-xl ${compact ? "h-11 w-11" : "h-14 w-14"}`}
            style={{ backgroundColor: `${color}1A` }}
          >
            <Icon className={compact ? "h-6 w-6" : "h-8 w-8"} style={{ color }} />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-foreground)]/40">
              {category}
            </p>
            <h3 className={`font-bold text-[var(--color-foreground)] ${compact ? "text-base" : "text-xl"}`}>
              {label}
            </h3>
          </div>
        </div>

        <p className={`mt-4 text-[var(--color-foreground)]/70 ${compact ? "text-xs" : "text-sm"}`}>
          {description}
        </p>

        <div className="mt-5 space-y-2.5">
          {highlights.map((point) => (
            <div key={point} className="flex items-start gap-2">
              <span
                className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: `${color}1A` }}
              >
                <Check className="h-2.5 w-2.5" style={{ color }} />
              </span>
              <span className={`text-[var(--color-foreground)]/80 ${compact ? "text-xs" : "text-sm"}`}>
                {point}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  export function DeviceMockup() {
    const [activeTab, setActiveTab] = useState(0);
    const [selectedTech, setSelectedTech] = useState(null);
    const pausedRef = useRef(false);
    const resumeTimer = useRef(null);

    // Auto-cycle between tabs every few seconds, unless paused or a detail page is open
    useEffect(() => {
      const id = setInterval(() => {
        if (pausedRef.current || selectedTech) {
          return;
        }
        setActiveTab((prev) => (prev + 1) % tabs.length);
      }, AUTO_CYCLE_MS);

      return () => clearInterval(id);
    }, [selectedTech]);

    useEffect(() => {
      return () => {
        if (resumeTimer.current) {
          clearTimeout(resumeTimer.current);
        }
      };
    }, []);

    // Manual tab click: switch immediately and stop the auto-cycle for 10s
    const handleManualSelect = useCallback((i) => {
      setActiveTab(i);
      pausedRef.current = true;

      if (resumeTimer.current) {
        clearTimeout(resumeTimer.current);
      }

      resumeTimer.current = setTimeout(() => {
        pausedRef.current = false;
      }, PAUSE_AFTER_CLICK_MS);
    }, []);

    // Open a tech's detail page and hold the auto-cycle until the user goes back
    const openDetail = useCallback(
      (item) => {
        setSelectedTech({ ...item, category: tabs[activeTab] });
        pausedRef.current = true;
        if (resumeTimer.current) clearTimeout(resumeTimer.current);
      },
      [activeTab]
    );

    const closeDetail = useCallback(() => {
      setSelectedTech(null);
      pausedRef.current = true;
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      resumeTimer.current = setTimeout(() => {
        pausedRef.current = false;
      }, PAUSE_AFTER_CLICK_MS);
    }, []);

    return (
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-14 w-full max-w-3xl font-ter"
        id="skills"
      >
        {/* Laptop — desktop/tablet only */}
        <div className="relative mx-auto hidden w-full max-w-2xl md:block">
          <div className="relative aspect-[16/10] w-full rounded-t-[2rem] border-[10px] border-b-0 border-foreground bg-zinc-50 transition-colors duration-300 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.15)]">
            <div className="absolute inset-0 m-3 flex flex-col overflow-hidden rounded-t-2xl bg-[var(--color-background)]">
              {/* Title bar */}
              <div className="flex items-center gap-3 border-b border-[var(--color-primary-light)]/20 px-4 py-2.5 min-h-[55px]">
                <TrafficLights />
                <ScreenHeader
                  detailOpen={!!selectedTech}
                  onBack={closeDetail}
                  activeTab={activeTab}
                  setActiveTab={handleManualSelect}
                  layoutId="activeTabBg-laptop"
                  category={selectedTech?.category}
                />
              </div>

              {/* Content */}
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  {selectedTech ? (
                    <TechDetail key="detail" tech={selectedTech} />
                  ) : (
                    <TechGrid
                      key={tabs[activeTab]}
                      items={stacks[tabs[activeTab]]}
                      onSelect={openDetail}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Base / hinge */}
          <div className="mx-auto h-3 w-full lg:w-[130%] relative left-[50%] -translate-x-1/2 max-w-[calc(2rem+42rem)] rounded-b-md bg-foreground transition-colors duration-300" />
        </div>

        {/* Phone — mobile only */}
        <div className="relative mx-auto block w-full max-w-[260px] md:hidden">
          <div className="relative aspect-[9/19.5] w-full rounded-[2.25rem] border-[8px] border-zinc-900 bg-zinc-50 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.25)]">
            {/* Notch */}
            <div className="absolute left-1/2 top-0 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-zinc-900" />
            <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.65rem] bg-[var(--color-background)]">
              <div className="flex justify-center px-3 pb-2 pt-7">
                <ScreenHeader
                  detailOpen={!!selectedTech}
                  onBack={closeDetail}
                  activeTab={activeTab}
                  setActiveTab={handleManualSelect}
                  layoutId="activeTabBg-phone"
                  category={selectedTech?.category}
                />
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar">
                <AnimatePresence mode="wait">
                  {selectedTech ? (
                    <TechDetail key="detail" tech={selectedTech} compact />
                  ) : (
                    <TechGrid
                      key={tabs[activeTab]}
                      items={stacks[tabs[activeTab]]}
                      compact
                      onSelect={openDetail}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }