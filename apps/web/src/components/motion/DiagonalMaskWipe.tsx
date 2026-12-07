"use client";

import { type ReactNode, useEffect, useRef } from "react";

interface DiagonalMaskWipeProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delayMs?: number;
}

/**
 * Ondo-inspired 45deg feathered diagonal mask wipe that develops atmospheric blocks
 * without trapping elements at opacity: 0 or triggering extra React renders.
 */
export default function DiagonalMaskWipe({
  children,
  className = "",
  immediate = false,
  delayMs = 0,
}: DiagonalMaskWipeProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => {
      el.removeAttribute("data-mask-pending");
      el.setAttribute("data-mask-visible", "true");
    };

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      show();
      return;
    }

    if (immediate) {
      el.setAttribute("data-mask-pending", "true");
      const timer = window.setTimeout(show, Math.max(40, delayMs));
      return () => window.clearTimeout(timer);
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      show();
      return;
    }

    el.setAttribute("data-mask-pending", "true");
    let revealTimer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealTimer = window.setTimeout(show, delayMs);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -4% 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (revealTimer !== undefined) window.clearTimeout(revealTimer);
    };
  }, [immediate, delayMs]);

  return (
    <div ref={ref} className={`velora-mask-wipe ${className}`}>
      {children}
    </div>
  );
}
