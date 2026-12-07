'use client';

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import MagneticButton from "./MagneticButton";

interface GlowButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
}

export default function GlowButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: GlowButtonProps) {
  const variants = {
    primary: "btn-primary text-[#1A1A2E] border border-[#C9A84C]/50",
    secondary:
      "bg-white/75 backdrop-blur-sm border border-[#1A1A2E]/15 text-[#1A1A2E] hover:bg-white hover:border-[#1A1A2E]/30 hover:shadow-[0_10px_26px_rgba(26,26,46,0.08)]",
    ghost:
      "bg-transparent border border-[#1A1A2E]/15 text-[#1A1A2E]/80 hover:text-[#1A1A2E] hover:bg-white/40",
  };

  const sizes = {
    md: "min-h-[44px] px-7 py-3 text-xs md:text-[13px]",
    lg: "min-h-[48px] px-8 py-3.5 text-xs md:text-[13px]",
  };

  if (variant === "primary") {
    return (
      <MagneticButton
        onClick={onClick}
        className={`${sizes[size]} ${className}`}
        {...(rest as Record<string, unknown>)}
      >
        {children}
      </MagneticButton>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.98 }}
      className={`glow-button relative inline-flex items-center justify-center gap-2 rounded-full font-body font-normal tracking-[0.18em] uppercase whitespace-nowrap transition-all duration-400 cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`}
      data-cursor-hover
      {...rest}
    >
      {children}
    </motion.button>
  );
}
