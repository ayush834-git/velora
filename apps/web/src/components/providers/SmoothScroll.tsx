"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import OrganicThreadOverlay from "@/components/motion/OrganicThreadOverlay";
import ScrollRuler from "@/components/motion/ScrollRuler";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      anchors: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    const syncScrollLock = () => {
      if (document.documentElement.getAttribute("data-scroll-locked") === "true") {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const lockObserver = new MutationObserver(syncScrollLock);
    lockObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-scroll-locked"],
    });
    syncScrollLock();

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    let refreshTimer: number | null = null;
    const scheduleRefresh = () => {
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    window.addEventListener("resize", scheduleRefresh, { passive: true });
    window.addEventListener("orientationchange", scheduleRefresh);
    scheduleRefresh();

    return () => {
      lockObserver.disconnect();
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      window.removeEventListener("resize", scheduleRefresh);
      window.removeEventListener("orientationchange", scheduleRefresh);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <OrganicThreadOverlay />
      <ScrollRuler />
      {children}
    </>
  );
}
