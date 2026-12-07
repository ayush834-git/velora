"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface HairlineRuleProps {
  className?: string;
  maxWidthClass?: string;
}

export default function HairlineRule({
  className = "",
  maxWidthClass = "max-w-7xl mx-auto px-6 md:px-12 lg:px-16",
}: HairlineRuleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();

  return (
    <div ref={ref} aria-hidden="true" className={`${maxWidthClass} ${className}`}>
      <motion.div
        className="h-px w-full origin-center"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(154,116,32,0.28) 25%, rgba(201,168,76,0.45) 50%, rgba(154,116,32,0.28) 75%, transparent 100%)",
        }}
        initial={prefersReduced ? false : { scaleX: 0.15, opacity: 0.2 }}
        animate={inView || prefersReduced ? { scaleX: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
