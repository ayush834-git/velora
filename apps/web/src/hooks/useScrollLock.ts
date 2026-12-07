"use client";

import { useEffect } from "react";

let lockCount = 0;
let previousOverflow = "";
let previousPaddingRight = "";

function applyBodyScrollLock() {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (lockCount === 0) {
    previousOverflow = root.style.overflow;
    previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    root.style.overflow = "hidden";
    root.setAttribute("data-scroll-locked", "true");
  }
  lockCount += 1;
}

function releaseBodyScrollLock() {
  if (typeof document === "undefined") return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    const root = document.documentElement;
    root.style.overflow = previousOverflow;
    document.body.style.paddingRight = previousPaddingRight;
    root.removeAttribute("data-scroll-locked");
  }
}

/**
 * Reference-counted viewport scroll lock that halts document/Lenis scroll behind modals
 * while allowing child containers marked with `data-lenis-prevent` to scroll natively.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    applyBodyScrollLock();
    return () => {
      releaseBodyScrollLock();
    };
  }, [locked]);
}
