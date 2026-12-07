"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface BlurMaskTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  splitBy?: "chars" | "words";
  highlightWord?: string;
  highlightClassName?: string;
  immediate?: boolean;
}

export default function BlurMaskText({
  text,
  className = "",
  style,
  delay = 0,
  stagger = 0.028,
  as: Tag = "h2",
  splitBy = "words",
  highlightWord,
  highlightClassName = "font-accent italic font-normal text-golden-warm",
  immediate = false,
}: BlurMaskTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const prefersReduced = useReducedMotion();

  const shouldReveal = Boolean(immediate || inView || prefersReduced);
  const parts = splitBy === "chars" ? text.split("") : text.split(" ");
  const normalizedTarget = highlightWord?.toLowerCase().replace(/[^a-z0-9]/g, "");

  return (
    <Tag ref={ref} className={className} style={style} aria-label={text}>
      {parts.map((part, i) => {
        const cleanWord = part.toLowerCase().replace(/[^a-z0-9]/g, "");
        const isHighlighted = Boolean(normalizedTarget && cleanWord === normalizedTarget);

        return (
          <span
            key={i}
            className="inline-block overflow-hidden align-bottom pb-[0.18em] -mb-[0.18em]"
          >
            <motion.span
              initial={
                prefersReduced
                  ? false
                  : { y: "92%", opacity: 0, filter: "blur(5px)" }
              }
              animate={
                shouldReveal
                  ? { y: "0%", opacity: 1, filter: "blur(0px)" }
                  : undefined
              }
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : {
                      duration: 0.56,
                      delay: Math.min(delay, 0.14) + Math.min(i * Math.min(stagger, 0.03), 0.22),
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className={`inline-block ${isHighlighted ? highlightClassName : ""}`}
              style={{
                whiteSpace: splitBy === "chars" ? "pre" : undefined,
              }}
            >
              {part}
              {splitBy === "words" && i < parts.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
