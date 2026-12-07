"use client";

import SpotlightCard from "@/components/motion/SpotlightCard";
import BlurMaskText from "@/components/motion/BlurMaskText";
import HairlineRule from "@/components/motion/HairlineRule";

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
  return (
    <section className="relative px-6 md:px-12 lg:px-16 py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12 md:mb-14 text-center md:text-left">
          <span className="velora-eyebrow mb-3 block">
            The Ritual
          </span>
          <BlurMaskText
            text="Three steps to your next obsession"
            as="h2"
            highlightWord="obsession"
            className="velora-section-title font-light text-ink"
            style={{ fontSize: "var(--text-headline)" }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {STEPS.map((step) => (
            <SpotlightCard
              key={step.number}
              className="rounded-2xl bg-[#FAF6EE]/78 backdrop-blur-md border border-[#1A1A2E]/10 shadow-[0_12px_36px_rgba(26,26,46,0.04)] hover:border-[#9A7420]/40 hover:-translate-y-0.5 transition-all duration-500 p-8 md:p-10"
            >
              <div
                className="font-display font-light leading-none mb-6 select-none text-gradient-gold"
                style={{
                  fontSize: "clamp(2.85rem, 4.6vw, 4.1rem)",
                }}
              >
                {step.number}
              </div>

              <div className="w-9 h-px mb-6 bg-gradient-to-r from-[#9A7420]/70 to-transparent" />

              <h3 className="font-display font-normal text-ink mb-3 tracking-tight text-2xl md:text-[26px]">
                {step.title}
              </h3>
              <p className="text-ink-soft font-light leading-[1.7] font-body text-[15px]">
                {step.body}
              </p>
            </SpotlightCard>
          ))}
        </div>

        <HairlineRule maxWidthClass="w-full" className="mt-20 md:mt-24" />
      </div>
    </section>
  );
}
