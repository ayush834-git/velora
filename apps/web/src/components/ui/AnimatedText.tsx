"use client";

import BlurMaskText from "@/components/motion/BlurMaskText";

interface AnimatedTextProps {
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

export default function AnimatedText(props: AnimatedTextProps) {
  return <BlurMaskText {...props} />;
}
