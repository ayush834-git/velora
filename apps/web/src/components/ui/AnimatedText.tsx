"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  splitBy?: "chars" | "words";
}

export default function AnimatedText({
  text,
  className = "",
  style,
  delay = 0,
  stagger = 0.04,
  as: Tag = "h1",
  splitBy = "words",
}: AnimatedTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  const parts = splitBy === "chars" ? text.split("") : text.split(" ");

  return (
    <Tag
      ref={ref}
      className={className}
      style={style}
      aria-label={text}
    >
      {parts.map((part, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em]"
        >
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            animate={isInView ? { y: "0%", opacity: 1 } : {}}
            transition={{
              duration: 0.38,
              delay: Math.min(delay, 0.12) + Math.min(i * Math.min(stagger, 0.025), 0.18),
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block"
            style={{
              whiteSpace: splitBy === "chars" ? "pre" : undefined,
            }}
          >
            {part}
            {splitBy === "words" && i < parts.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
