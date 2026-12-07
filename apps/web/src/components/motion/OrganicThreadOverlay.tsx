"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Ondo-inspired continuous 1px gold spline & gliding diamond waypoint weaving down the
 * right architectural margin to dissolve harsh vertical section breaks.
 */
export default function OrganicThreadOverlay() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  const pathLength = useTransform(smooth, [0, 1], [0.08, 1]);
  const orbY = useTransform(smooth, [0, 1], [64, 836]);
  const orbX = useTransform(smooth, [0, 0.25, 0.5, 0.75, 1], [1396, 1380, 1402, 1384, 1396]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 hidden xl:block overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <motion.path
          d="M 1396 48 C 1372 210, 1412 360, 1392 490 C 1372 620, 1408 735, 1396 852"
          fill="none"
          stroke="rgba(201, 168, 76, 0.2)"
          strokeWidth="0.75"
          style={{ pathLength }}
        />
        <motion.circle
          cx={orbX}
          cy={orbY}
          r="2.2"
          fill="rgba(201, 168, 76, 0.72)"
        />
      </svg>
    </div>
  );
}
