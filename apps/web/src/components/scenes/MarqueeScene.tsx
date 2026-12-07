"use client";

import { motion, useReducedMotion } from "framer-motion";

const ROW_ONE = [
  "Drama",
  "✦",
  "One click. One film.",
  "Thriller",
  "·",
  "No paradox of choice",
  "Sci-Fi",
  "✦",
  "Comfort",
  "·",
  "Today's pick awaits",
  "Romance",
  "✦",
  "Animation",
  "·",
];

const ROW_TWO = [
  "Mind-Bending",
  "·",
  "Every viewing a rebirth",
  "Epic",
  "✦",
  "Dark",
  "·",
  "Fate chooses today",
  "Underrated",
  "✦",
  "Essential Cinema",
  "·",
  "Classic",
  "✦",
  "Foreign Film",
  "·",
];

const ROW_THREE = [
  "Director Picks",
  "✦",
  "Curated by mood",
  "·",
  "One spin, one answer",
  "✦",
  "No endless scrolling",
  "·",
  "Velora",
  "✦",
  "Fate chooses today",
  "·",
];

function TickerRow({
  items,
  reverse = false,
  duration = 32,
  reduced = false,
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
  reduced?: boolean;
}) {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden py-3.5 border-y border-ink/[0.06] transform-gpu [backface-visibility:hidden]">
      <motion.div
        className="flex items-center gap-12 whitespace-nowrap transform-gpu [backface-visibility:hidden]"
        initial={{ x: reverse ? "-33.333%" : "0%" }}
        animate={reduced ? undefined : { x: reverse ? ["-33.333%", "0%"] : ["0%", "-33.333%"] }}
        transition={reduced ? undefined : { duration, ease: "linear", repeat: Infinity }}
        style={{ width: "max-content", willChange: "transform" }}
      >
        {repeated.map((item, i) => {
          const isDivider = item === "✦" || item === "·";
          const isPhrase = item.includes(" ") || item.length > 14;
          return (
            <span
              key={i}
              className={[
                "select-none",
                isDivider
                  ? "text-golden-warm text-xs"
                  : isPhrase
                    ? "font-accent italic text-[15px] tracking-[0.04em] text-ink/80"
                    : "font-body font-light text-[11px] tracking-[0.3em] uppercase text-ink-soft",
              ].join(" ")}
            >
              {item}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function MarqueeScene() {
  const reduced = useReducedMotion();

  return (
    <section
      className="velora-scroll-drift relative z-10 overflow-hidden"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-[#9A7420]/25 to-transparent mb-1"
      />
      <TickerRow items={ROW_ONE} duration={34} reduced={Boolean(reduced)} />
      <TickerRow items={ROW_TWO} reverse duration={28} reduced={Boolean(reduced)} />
      <TickerRow items={ROW_THREE} duration={40} reduced={Boolean(reduced)} />
      <div
        aria-hidden="true"
        className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-[#9A7420]/20 to-transparent mt-1"
      />
    </section>
  );
}
