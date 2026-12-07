"use client";

import { useMemo, useRef, useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useFilters, FiltersState } from "@/context/FilterContext";
import { useScrollLock } from "@/hooks/useScrollLock";
import MagneticButton from "./MagneticButton";
import SlidingCounter from "@/components/motion/SlidingCounter";

const GENRES = [
  "Action",
  "Drama",
  "Comedy",
  "Sci-Fi",
  "Horror",
  "Romance",
  "Thriller",
  "Animation",
];
const MOODS = ["Mind-Bending", "Comfort", "Dark", "Uplifting", "Epic", "Romantic"];
const ERAS = ["Classic (pre-1980)", "80s & 90s", "2000s", "2010s", "Recent (2020+)"];
const LANGUAGES = ["English", "Korean", "Japanese", "French", "Spanish", "Hindi"];
const RATINGS = ["9+ Masterpiece", "8+ Excellent", "7+ Great", "Any"];

const FILTER_GROUPS = [
  { key: "genre" as const, label: "GENRE", items: GENRES },
  { key: "mood" as const, label: "MOOD", items: MOODS },
  { key: "era" as const, label: "ERA", items: ERAS },
  { key: "language" as const, label: "LANGUAGE", items: LANGUAGES },
  { key: "rating" as const, label: "RATING", items: RATINGS },
];

/**
 * Calculates a dynamic, deterministic catalog match count based on active filters.
 */
function getEstimatedFilmCount(filters: FiltersState): number {
  const activeEntries = Object.entries(filters).filter(
    ([, v]) => v !== null && v !== "" && v !== "Any"
  );
  if (activeEntries.length === 0) return 1480;

  let count = 1480;
  activeEntries.forEach(([key, val]) => {
    let factor = 0.32;
    if (key === "genre") factor = 0.25;
    if (key === "mood") factor = 0.28;
    if (key === "rating") {
      if (val?.includes("9+")) factor = 0.09;
      else if (val?.includes("8+")) factor = 0.24;
      else factor = 0.45;
    }
    if (key === "language") factor = val === "English" ? 0.58 : 0.16;
    if (key === "era") factor = val?.includes("pre-1980") ? 0.14 : 0.32;
    count = Math.round(count * factor);
  });

  return Math.max(count, 8);
}

export default function FilterPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { filters, setFilter, clearFilters } = useFilters();
  useScrollLock(isOpen);

  const activeFilterList = useMemo(() => {
    const list: string[] = [];
    if (filters.genre) list.push(filters.genre);
    if (filters.mood) list.push(filters.mood);
    if (filters.era) list.push(filters.era);
    if (filters.language) list.push(filters.language);
    if (filters.rating && filters.rating !== "Any") list.push(filters.rating);
    return list;
  }, [filters]);

  const activeCount = activeFilterList.length;
  const estimatedFilmCount = useMemo(() => getEstimatedFilmCount(filters), [filters]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      triggerRef.current?.focus();
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleChipClick = (
    category: "genre" | "mood" | "era" | "language" | "rating",
    item: string
  ) => {
    setFilter(category, item);
  };

  return (
    <div className="relative z-40">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-expanded={isOpen}
        aria-label={`Open filter settings (${activeCount} active)`}
        className="btn-premium min-h-[44px] px-4 sm:px-5 py-2.5 cursor-pointer font-body text-xs uppercase tracking-[0.14em] font-medium leading-none flex items-center gap-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7420] whitespace-nowrap"
        data-cursor-hover
      >
        <svg className="w-4 h-4 text-[#9A7420]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
          />
        </svg>
        <span className="leading-none flex items-center gap-1 font-light">
          <span>Filters</span>
          {activeCount > 0 && (
            <span className="inline-flex items-center font-mono text-[11px] text-[#9A7420]">
              (<SlidingCounter value={activeCount} />)
            </span>
          )}
        </span>
      </button>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <>
                {/* Backdrop blur overlay */}
                <motion.div
                  className="fixed inset-0 z-[4500] bg-[#1A1A2E]/45 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setIsOpen(false)}
                />

                {/* Editorial Control Panel */}
                <motion.aside
                  ref={panelRef}
                  data-lenis-prevent
                  initial={{ opacity: 0, scale: 0.97, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed z-[4510] right-4 md:right-10 top-20 h-[82vh] max-h-[800px] min-h-0
                    w-[calc(100%-2rem)] md:w-full max-w-[520px] border border-[#1A1A2E]/12 rounded-[24px]
                    bg-[#FAF6EE]/96 backdrop-blur-[28px] flex flex-col overflow-hidden
                    shadow-[0_32px_90px_rgba(26,26,46,0.22)]"
                  role="dialog"
                  aria-label="Filter options"
                >
              {/* Header section */}
              <div className="p-6 sm:p-8 pb-5 relative z-30 border-b border-[#1A1A2E]/8 bg-[#FAF6EE]/90 backdrop-blur-md">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-3xl text-ink font-display font-light tracking-tight">
                      Filters
                    </h3>
                    <p className="text-sm text-ink-soft mt-1.5 font-body">
                      Craft your perfect recommendation.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={clearFilters}
                      disabled={activeCount === 0}
                      className="min-h-[36px] px-2 text-xs font-body uppercase tracking-[0.16em] text-ink-soft hover:text-[#9A7420] transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                      data-cursor-hover
                    >
                      Clear All
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      aria-label="Close filter drawer"
                      className="w-9 h-9 rounded-full border border-[#1A1A2E]/12 text-ink-soft hover:text-ink hover:border-[#1A1A2E]/30 flex items-center justify-center transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Active Filter Summary Bar */}
                <div className="mt-5 pt-3.5 flex items-center justify-between gap-3 text-xs border-t border-[#1A1A2E]/8 min-h-[32px]">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                        activeCount > 0 ? "bg-[#9A7420]" : "bg-ink-muted/40"
                      }`}
                    />
                    <span className="font-body tracking-[0.12em] uppercase text-ink-soft truncate">
                      {activeCount > 0
                        ? activeFilterList.join("  •  ")
                        : "No filters selected"}
                    </span>
                  </div>
                  {activeCount > 0 && (
                    <span className="shrink-0 text-xs font-body uppercase tracking-[0.12em] px-3 py-1 rounded-full bg-[#C9A84C]/20 text-[#6F5212] font-medium inline-flex items-center gap-1.5">
                      <SlidingCounter value={activeCount} />
                      <span>Selected</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Scrollable Content Container with Top & Bottom Fade Mask */}
              <div className="relative flex-1 min-h-0 overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#FAF6EE] to-transparent z-20" />

                <div
                  data-lenis-prevent
                  className="h-full overflow-y-auto overscroll-contain px-6 sm:px-8 pt-6 pb-28 space-y-9 relative z-10 custom-scrollbar"
                >
                  {FILTER_GROUPS.map((group, groupIndex) => (
                    <motion.section
                      key={group.key}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: groupIndex * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <h4 className="text-xs font-body font-semibold uppercase tracking-[0.22em] text-ink-soft mb-4 flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9A7420]" />
                        {group.label}
                      </h4>

                      <div
                        className="flex flex-wrap gap-2.5"
                        role="listbox"
                        aria-label={group.label}
                      >
                        {group.items.map((item) => {
                          const active = filters[group.key] === item;

                          return (
                            <button
                              key={item}
                              type="button"
                              role="option"
                              aria-selected={active}
                              onClick={() =>
                                handleChipClick(
                                  group.key as "genre" | "mood" | "era" | "language" | "rating",
                                  item
                                )
                              }
                              className={`relative px-4.5 py-2.5 min-h-[44px] rounded-full text-xs font-body uppercase tracking-[0.1em] font-medium leading-none cursor-pointer transition-all duration-200 ease-out flex items-center gap-2 select-none border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7420]
                                ${
                                  active
                                    ? "bg-[#1A1A2E] text-[#F5F0E8] border-[#1A1A2E] font-medium shadow-[0_8px_20px_rgba(26,26,46,0.18)]"
                                    : "bg-[#F5F0E8]/90 text-ink border-[#1A1A2E]/12 hover:bg-white hover:border-[#9A7420]/50"
                                }`}
                              data-cursor-hover
                            >
                              {active && (
                                <svg
                                  className="w-3.5 h-3.5 text-[#C9A84C] shrink-0"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={2.5}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4.5 12.75l6 6 9-13.5"
                                  />
                                </svg>
                              )}
                              <span>{item}</span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.section>
                  ))}
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#FAF6EE] to-transparent z-20" />
              </div>

              {/* Sticky Footer */}
              <div className="p-6 sm:p-7 relative z-30 border-t border-[#1A1A2E]/8 bg-[#FAF6EE]/92 backdrop-blur-xl rounded-b-[24px] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={clearFilters}
                  disabled={activeCount === 0}
                  className="btn-premium bg-white/90 border border-[#1A1A2E]/14 text-ink font-body text-xs uppercase tracking-[0.14em] font-medium px-6 py-3 min-h-[44px] rounded-full cursor-pointer hover:bg-white hover:border-[#1A1A2E]/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7420]"
                  data-cursor-hover
                >
                  Reset
                </button>

                <MagneticButton
                  onClick={() => setIsOpen(false)}
                  className="btn-primary font-body text-xs uppercase tracking-[0.14em] font-medium px-7 py-3 min-h-[44px] rounded-full ml-auto cursor-pointer"
                >
                  {activeCount === 0
                    ? "Show All Films"
                    : `Show ${estimatedFilmCount.toLocaleString()} Films`}
                </MagneticButton>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
