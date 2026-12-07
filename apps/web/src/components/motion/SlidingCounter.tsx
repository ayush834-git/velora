"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface SlidingCounterProps {
  value: number;
  className?: string;
}

export default function SlidingCounter({ value, className = "" }: SlidingCounterProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span className={`relative inline-flex items-center justify-center overflow-hidden ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "65%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-65%", opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
