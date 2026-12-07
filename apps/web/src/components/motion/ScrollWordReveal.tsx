"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";

function ScrubWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.26, 1]);
  return (
    <motion.span className="inline-block mr-[0.26em] will-change-[opacity]" style={{ opacity }}>
      {word}
    </motion.span>
  );
}

interface ScrollWordRevealProps {
  text: string;
  className?: string;
}

export default function ScrollWordReveal({ text, className = "" }: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.88", "end 0.54"],
  });

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, (index + 2.2) / words.length);
        return (
          <ScrubWord
            key={`${index}-${word}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
