"use client";

import type { ReactNode } from "react";

interface RollTextProps {
  text: string;
  className?: string;
}

/**
 * Dual-layer vertical rolling label inspired by Premotio and Latente micro-interactions.
 * Uses CSS attr(data-text) ::after so DOM textContent stays clean without duplicated text nodes.
 */
export function RollText({ text, className = "" }: RollTextProps) {
  return (
    <span className={`velora-roll-track ${className}`}>
      <span className="velora-roll-label" data-text={text}>
        {text}
      </span>
    </span>
  );
}

interface RollArrowProps {
  children?: ReactNode;
  direction?: "right" | "up-right" | "play";
  className?: string;
}

function HairlineGlyph({ direction }: { direction: "right" | "up-right" | "play" }) {
  if (direction === "play") {
    return (
      <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
        <path d="M3 2.2v7.6L10.2 6 3 2.2z" />
      </svg>
    );
  }
  if (direction === "up-right") {
    return (
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        <path d="M3.2 8.8L8.8 3.2M4 3.2h4.8v4.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="12" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M1 5h11.2M8.8 1.4L12.4 5 8.8 8.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Horizontal dual-glyph pass-through slide (±130% X offset) on parent hover/focus.
 * Uses SVG hairline icons so DOM textContent remains untouched.
 */
export function RollArrow({ children, direction = "right", className = "" }: RollArrowProps) {
  const glyph = children ?? <HairlineGlyph direction={direction} />;
  return (
    <span aria-hidden="true" className={`velora-arrow-track ${className}`}>
      <span className="velora-arrow-primary">{glyph}</span>
      <span className="velora-arrow-secondary">{glyph}</span>
    </span>
  );
}
