"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import GlowButton from "@/components/ui/GlowButton";
import CinematicDust from "@/components/ui/CinematicDust";
import BlurMaskText from "@/components/motion/BlurMaskText";
import DiagonalMaskWipe from "@/components/motion/DiagonalMaskWipe";
import { RollArrow, RollText } from "@/components/motion/RollText";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SUBTITLES = [
  "An AI-powered cinematic ritual for this exact moment.",
  "No endless scrolling. No algorithms. Just fate.",
  "One click. One film. The one you need right now.",
];

function SubtitleCycler({ prefersReduced }: { prefersReduced: boolean }) {
  const [subIndex, setSubIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSubIndex((i) => (i + 1) % SUBTITLES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative mt-8 mb-6 h-16 w-full md:h-20 flex justify-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={subIndex}
          initial={prefersReduced ? false : { y: 10, opacity: 0 }}
          animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
          exit={prefersReduced ? undefined : { y: -10, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute w-full px-4 text-lg md:text-xl text-ink-soft/85 font-body leading-[1.6] md:leading-[1.9] tracking-wide text-center"
        >
          {SUBTITLES[subIndex]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default function HeroScene() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const title = "Today, fate chooses your film.";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const overlayOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.62]);
  const headlineY = useTransform(scrollYProgress, [0, 0.65], [0, -48]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.35]);
  const headlineScale = useTransform(scrollYProgress, [0, 0.65], [1, 0.96]);

  const scrollToSpin = () => {
    const el = document.getElementById("spin");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="scene relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden pt-20 pb-14 px-4 sm:px-6 md:px-12 transform-gpu [backface-visibility:hidden]"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-cream/10 via-cream-warm/5 to-transparent pointer-events-none"
        initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
        animate={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={prefersReduced ? undefined : { opacity: overlayOpacity }}
      />

      <div className="hero-grain" aria-hidden="true" />

      <CinematicDust />

      <motion.div
        className="relative z-10 text-center w-full max-w-5xl mx-auto flex flex-col items-center"
        style={prefersReduced ? undefined : { y: headlineY, opacity: headlineOpacity, scale: headlineScale }}
      >
        <motion.div
          className="mb-5 flex flex-col items-center gap-1.5"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="velora-eyebrow">
            VELORA
          </span>
          <span className="font-script text-[19px] sm:text-[21px] leading-tight text-[#7A5913]">
            curated without algorithms
          </span>
        </motion.div>

        <DiagonalMaskWipe immediate delayMs={60}>
          <BlurMaskText
            text={title}
            as="h1"
            immediate={true}
            highlightWord="fate"
            highlightClassName="font-editorial italic font-normal text-[#8E6817]"
            className="velora-hero-title font-light text-ink flex flex-wrap justify-center gap-x-[0.22em] gap-y-[0.06em] py-1 mb-4"
            style={{ fontSize: "var(--text-hero)" }}
            delay={0.08}
            stagger={0.045}
          />
        </DiagonalMaskWipe>

        <SubtitleCycler prefersReduced={prefersReduced} />

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlowButton onClick={scrollToSpin} variant="primary" size="lg" className="velora-roll-trigger">
            <RollText text="Spin Now" />
            <RollArrow className="opacity-80" />
          </GlowButton>
          <GlowButton onClick={() => router.push("/watchlist")} variant="secondary" size="lg" className="velora-roll-trigger">
            <RollText text="My Watchlist" />
            <RollArrow direction="up-right" className="opacity-70" />
          </GlowButton>
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#F5F0E8]/30"
      />

      <motion.div
        className="absolute bottom-8 left-0 right-0 overflow-hidden flex justify-center opacity-60"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={prefersReduced ? undefined : { opacity: 0.6 }}
        transition={{ duration: 0.28, delay: 0.62 }}
        title="Scroll to discover"
      >
        <motion.div
          className="h-[2px] w-48 flex gap-3"
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-full w-4 bg-golden" />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
