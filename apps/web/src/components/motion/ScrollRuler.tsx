"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const TICK_COUNT = 25;

/**
 * Architectural millimeter scroll ruler along the right edge (Premotio-inspired),
 * using mix-blend-mode: difference so hairlines invert cleanly across parchment & obsidian scenes.
 */
export default function ScrollRuler() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.35,
  });

  const indicatorTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  if (prefersReduced) return null;

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed right-3.5 top-1/2 z-30 hidden -translate-y-1/2 lg:flex flex-col items-end mix-blend-difference select-none"
    >
      <div className="relative flex flex-col items-end gap-[7px] py-1">
        {Array.from({ length: TICK_COUNT }).map((_, i) => {
          const isMajor = i % 6 === 0;
          return (
            <span
              key={i}
              className={`block h-px transition-opacity duration-300 ${
                isMajor ? "w-3 bg-[#F5F0E8]/65" : "w-1.5 bg-[#F5F0E8]/30"
              }`}
            />
          );
        })}

        <motion.span
          className="absolute right-0 -mt-[2px] flex items-center gap-1"
          style={{ top: indicatorTop }}
        >
          <span className="h-[3px] w-4 rounded-full bg-[#C9A84C] shadow-[0_0_8px_rgba(201,168,76,0.65)]" />
        </motion.span>
      </div>
    </aside>
  );
}
