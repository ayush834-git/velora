"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STEPS = [
  {
    number: "01",
    title: "Set the mood",
    body: "Choose a genre, era, language, or emotional register. Or choose nothing — let fate have full control.",
  },
  {
    number: "02",
    title: "Spin the reel",
    body: "One click. The algorithm weighs quality, obscurity, and cultural resonance to surface something truly worthy.",
  },
  {
    number: "03",
    title: "Watch today",
    body: "Your film is revealed with its story, its world, and its reason for finding you right now. Press play.",
  },
];

export default function HowItWorksScene() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-12 lg:px-16 py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-14 text-center md:text-left"
        >
          <span className="velora-eyebrow mb-3">
            The Ritual
          </span>
          <h2
            className="velora-section-title font-display font-light text-ink"
            style={{ fontSize: "var(--text-headline)" }}
          >
            Three steps to your{" "}
            <span className="text-golden-warm font-normal italic">next obsession</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="relative p-8 md:p-10 rounded-2xl bg-[#FAF6EE]/80 backdrop-blur-md border border-[#1A1A2E]/10 shadow-[0_12px_36px_rgba(26,26,46,0.05)] hover:border-[#9A7420]/35 transition-all duration-300 overflow-hidden group"
            >
              <div
                className="font-display font-extralight leading-none mb-6 select-none text-gradient-gold"
                style={{
                  fontSize: "clamp(3rem, 5vw, 4.5rem)",
                }}
              >
                {step.number}
              </div>

              <div className="w-10 h-[2px] mb-6 bg-gradient-to-r from-[#9A7420] to-transparent opacity-60" />

              <h3 className="font-display font-medium text-ink mb-4 tracking-tight text-xl md:text-2xl">
                {step.title}
              </h3>
              <p className="text-ink-soft leading-[1.7] font-body text-base">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
