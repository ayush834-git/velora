"use client";
import { useRef } from "react";
import BlurMaskText from "@/components/motion/BlurMaskText";
import ScrollWordReveal from "@/components/motion/ScrollWordReveal";
import HairlineRule from "@/components/motion/HairlineRule";

const STATS = [
  { value: "10M+", label: "Films catalogued" },
  { value: "6", label: "Mood dimensions" },
  { value: "1", label: "Perfect pick for now" },
  { value: "∞", label: "Possible journeys" },
];

export default function ManifestoScene() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden"
    >
      {/* Decorative giant V */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-8 top-0
          font-display font-light leading-none text-ink/[0.025]"
        style={{ fontSize: "28vw" }}
      >
        V
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <span className="velora-eyebrow mb-7 md:mb-9 block">
          The Philosophy
        </span>

        <BlurMaskText
          text="Every film is a mirror."
          as="h2"
          highlightWord="mirror"
          className="velora-section-title font-light text-ink flex flex-wrap gap-x-[0.2em] gap-y-1"
          style={{
            fontSize: "clamp(2.35rem, 5vw, 4.75rem)",
            letterSpacing: "-0.026em",
            lineHeight: 1.04,
          }}
          stagger={0.035}
        />

        <ScrollWordReveal
          text="Velora reads the moment, not just your mood. The right film is rarely the most popular — it is the one that finds you exactly where you are today."
          className="mt-7 md:mt-9 max-w-xl text-ink font-light leading-[1.7] text-base md:text-lg"
        />

        <div className="mt-12">
          <HairlineRule maxWidthClass="w-full" className="mb-10" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
            {STATS.map((s) => (
              <div key={s.label}>
                <div
                  className="font-display font-light"
                  style={{
                    fontSize: "clamp(2.35rem, 4.2vw, 3.6rem)",
                    color: "var(--color-golden-warm)",
                  }}
                >
                  {s.value}
                </div>
                <div className="text-xs font-light tracking-[0.22em] uppercase text-ink-soft mt-2">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
