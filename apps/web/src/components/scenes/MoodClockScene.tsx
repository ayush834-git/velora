"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFilters } from "@/context/FilterContext";
import SpotlightCard from "@/components/motion/SpotlightCard";
import HairlineRule from "@/components/motion/HairlineRule";

// ─── Time → Mood data ────────────────────────────────────────────────────────
interface TimeMood {
  headline: string;
  sub: string;
  mood: string;
  accent: string;
  label: string;       // used in day-progress bar
  btnText: string;     // CTA label — never uses "tonight"
}

function getTimeMood(hour: number): TimeMood {
  if (hour >= 5 && hour < 8) return {
    headline: "Morning light.",
    sub: "Something gentle to ease into the day.",
    mood: "Comfort",
    accent: "#C9A84C",
    label: "Early Morning",
    btnText: "Set Comfort · Pick Now",
  };
  if (hour >= 8 && hour < 12) return {
    headline: "Clear-headed.",
    sub: "Something to sharpen the imagination right now.",
    mood: "Mind-Bending",
    accent: "#C9A84C",
    label: "Morning",
    btnText: "Set Mind-Bending · Pick Now",
  };
  if (hour >= 12 && hour < 15) return {
    headline: "Midday drift.",
    sub: "Something epic to carry you through the afternoon.",
    mood: "Epic",
    accent: "#C9A84C",
    label: "Midday",
    btnText: "Set Epic · Pick Now",
  };
  if (hour >= 15 && hour < 18) return {
    headline: "Afternoon glow.",
    sub: "Something warm and romantic for now.",
    mood: "Romantic",
    accent: "#C9A84C",
    label: "Afternoon",
    btnText: "Set Romantic · Pick Now",
  };
  if (hour >= 18 && hour < 21) return {
    headline: "Golden hour.",
    sub: "Something that earns its ending.",
    mood: "Comfort",
    accent: "#C9A84C",
    label: "Golden Hour",
    btnText: "Set Comfort · Pick Now",
  };
  if (hour >= 21 && hour < 23) return {
    headline: "Late evening.",
    sub: "Something that holds weight.",
    mood: "Dark",
    accent: "#C9A84C",
    label: "Evening",
    btnText: "Set Dark · Pick Now",
  };
  return {
    headline: "The quiet hours.",
    sub: "Something that asks the hard questions.",
    mood: "Mind-Bending",
    accent: "#C9A84C",
    label: "Late Night",
    btnText: "Set Mind-Bending · Pick Now",
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

// ─── Single flip card ─────────────────────────────────────────────────────────
function FlipCard({ digit, accent }: { digit: string; accent: string }) {
  return (
    <div
      className="relative w-[58px] h-[74px] sm:w-[86px] sm:h-[106px] md:w-[104px] md:h-[124px] shrink-0"
      style={{ perspective: 500 }}
    >
      {/* Dark card body */}
      <div
        className="absolute inset-0 rounded-xl sm:rounded-2xl"
        style={{
          background: "linear-gradient(160deg, #1c1a30 0%, #0f0e1e 100%)",
          boxShadow: "0 16px 40px rgba(26,26,46,0.28), 0 1px 0 rgba(255,255,255,0.06) inset",
        }}
      />

      {/* Split digit reveal */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={digit}
          initial={{ opacity: 0, rotateX: -28 }}
          animate={{ opacity: 1, rotateX: 0 }}
          exit={{ opacity: 0, rotateX: 28 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center font-mono text-[#F5F0E8] select-none text-[34px] sm:text-[52px] md:text-[64px] leading-none"
          style={{
            fontFamily: "var(--font-mono)",
            textShadow: `0 0 22px ${accent}55`,
          }}
        >
          {digit}
        </motion.div>
      </AnimatePresence>

      {/* Horizontal fold crease */}
      <div
        className="absolute left-0 right-0 z-10 pointer-events-none"
        style={{ top: "50%", height: 1.5, background: "rgba(0,0,0,0.45)" }}
      />

      {/* Corner screws */}
      {[["top-1.5 left-1.5 sm:top-2 sm:left-2"], ["top-1.5 right-1.5 sm:top-2 sm:right-2"], ["bottom-1.5 left-1.5 sm:bottom-2 sm:left-2"], ["bottom-1.5 right-1.5 sm:bottom-2 sm:right-2"]].map(([pos]) => (
        <div
          key={pos}
          className={`absolute w-1.5 h-1.5 rounded-full z-10 ${pos}`}
          style={{ background: "radial-gradient(circle at 35% 35%, #2a2840, #141226)", border: "1px solid rgba(255,255,255,0.06)" }}
        />
      ))}

      {/* Accent hairline at bottom edge */}
      <div
        className="absolute bottom-0 left-3 right-3 rounded-full z-10 opacity-55"
        style={{ height: 1.5, background: accent }}
      />
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────
export default function MoodClockScene() {
  const [now, setNow] = useState<Date | null>(null);
  const [accepted, setAccepted] = useState(false);
  const { setFilter } = useFilters();

  // Client-only async tick prevents SSR mismatch and synchronous effect cascades
  useEffect(() => {
    const syncId = window.setTimeout(() => setNow(new Date()), 0);
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.clearTimeout(syncId);
      window.clearInterval(id);
    };
  }, []);

  const handleAccept = useCallback(() => {
    const currentHour = (now ?? new Date()).getHours();
    const mood = getTimeMood(currentHour);
    setFilter("mood", mood.mood);
    setAccepted(true);
    window.setTimeout(() => {
      document.getElementById("spin")?.scrollIntoView({ behavior: "smooth" });
    }, 650);
  }, [now, setFilter]);

  const handleDecline = useCallback(() => {
    document.getElementById("curated")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const hour = now ? now.getHours() : 20;
  const min = now ? now.getMinutes() : 0;
  const mood = getTimeMood(hour);
  const displayH = now ? (hour % 12 || 12) : 8;
  const hStr = now ? pad(displayH) : "--";
  const mStr = now ? pad(min) : "--";
  const ampm = hour < 12 ? "AM" : "PM";

  // Day progress (0–100)
  const dayPct = now ? ((hour * 60 + min) / (24 * 60)) * 100 : 75;

  return (
    <section
      id="mood-clock"
      className="relative overflow-hidden flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-16 py-20 md:py-28"
    >
      {/* Film strip perforation columns — hidden on narrow viewports */}
      {["left-0", "right-0"].map((side) => (
        <div
          key={side}
          className={`hidden md:flex absolute top-0 bottom-0 ${side} flex-col justify-around py-6 pointer-events-none`}
          style={{ width: 52, opacity: 0.04 }}
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="mx-auto rounded-sm flex-shrink-0"
              style={{ width: 28, height: 20, background: "var(--color-ink)" }}
            />
          ))}
        </div>
      ))}

      {/* Ambient radial pulse */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 50% 45% at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-3xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center mb-8 md:mb-10 text-center"
        >
          <span className="velora-eyebrow mb-3">
            The Hour
          </span>
          <span className="font-display text-xs tracking-[0.26em] uppercase text-ink-soft">
            ✦ What are you watching today?
          </span>
        </motion.div>

        {/* Flip clock */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="flex items-center justify-center gap-1.5 sm:gap-3 md:gap-4 mb-10"
        >
          <FlipCard digit={hStr[0]} accent={mood.accent} />
          <FlipCard digit={hStr[1]} accent={mood.accent} />

          {/* Colon */}
          <div className="flex flex-col gap-2.5 px-0.5 sm:px-1">
            {[0, 1].map((i) => (
              <motion.div
                key={i}
                className="rounded-full bg-[#9A7420] w-2 h-2"
                animate={{ opacity: [0.85, 0.2, 0.85] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.6 }}
              />
            ))}
          </div>

          <FlipCard digit={mStr[0]} accent={mood.accent} />
          <FlipCard digit={mStr[1]} accent={mood.accent} />

          {/* AM/PM */}
          <div className="flex flex-col gap-1 ml-1 sm:ml-2">
            {["AM", "PM"].map((label) => {
              const isCurrent = label === ampm;
              return (
                <div
                  key={label}
                  className={`px-2 py-1 rounded text-xs font-mono tracking-wider transition-colors ${
                    isCurrent
                      ? "bg-[#1A1A2E] text-[#C9A84C] font-medium"
                      : "text-ink-muted"
                  }`}
                >
                  {label}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Mood suggestion card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="w-full max-w-[600px] rounded-2xl overflow-hidden bg-[#FAF6EE]/85 backdrop-blur-xl border border-[#1A1A2E]/10 shadow-[0_14px_44px_rgba(26,26,46,0.06)]"
        >
          <SpotlightCard>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 p-6 sm:px-7 sm:py-6">
              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                  <span className="text-[11px] font-mono font-normal uppercase tracking-[0.22em] text-golden-warm">
                    {mood.label}
                  </span>
                </div>
                <h3 className="font-display font-light text-ink text-2xl md:text-[28px] leading-tight mb-1">
                  {mood.headline}
                </h3>
                <p className="font-body font-light text-ink-soft text-sm leading-[1.6]">{mood.sub}</p>
              </div>

              {/* CTAs */}
              <AnimatePresence mode="wait">
                {!accepted ? (
                  <motion.div
                    key="cta"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col sm:items-end gap-2.5 flex-shrink-0"
                  >
                    <button
                      type="button"
                      onClick={handleAccept}
                      className="btn-primary btn-premium min-h-[44px] px-6 py-2.5 text-xs font-body font-normal uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer"
                      aria-label={`${mood.btnText} — mood filter for this time of day`}
                    >
                      {mood.btnText}
                    </button>

                    <button
                      type="button"
                      onClick={handleDecline}
                      className="btn-premium border border-[#1A1A2E]/15 bg-white/75 text-[#1A1A2E] hover:border-[#9A7420]/50 min-h-[44px] px-5 py-2.5 text-xs font-body font-normal uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer"
                    >
                      I&rsquo;ll choose
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-2.5 flex-shrink-0"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#C9A84C]" />
                    <span className="text-xs font-body tracking-[0.18em] uppercase text-golden-warm font-medium">
                      {mood.mood} · Scrolling
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Day progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="w-full max-w-[600px] mt-8"
        >
          <div className="flex justify-between mb-2.5 text-[11px] tracking-[0.2em] uppercase text-ink-soft font-mono">
            <span>12 AM</span>
            <span className="text-golden-warm font-normal">
              Now · {mood.label}
            </span>
            <span>11 PM</span>
          </div>
          <div className="h-px rounded-full overflow-visible relative bg-[#1A1A2E]/12">
            <motion.div
              className="h-full rounded-full relative origin-left bg-gradient-to-r from-[#9A7420] to-[#C9A84C]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: dayPct / 100 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <div className="absolute -right-1 -top-[3px] w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
            </motion.div>
          </div>
        </motion.div>

        <HairlineRule maxWidthClass="w-full" className="mt-16 md:mt-20" />
      </div>
    </section>
  );
}
