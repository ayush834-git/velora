"use client";
import { useRef, useLayoutEffect } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "@/lib/gsapConfig";

const STATS = [
  { value: "10M+", label: "Films catalogued" },
  { value: "6", label: "Mood dimensions" },
  { value: "1", label: "Perfect pick for now" },
  { value: "∞", label: "Possible journeys" },
];

export default function ManifestoScene() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.05 });

  useLayoutEffect(() => {
    if (!headlineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".manifesto-word", {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 85%",
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden"
    >
      {/* Decorative giant V */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-8 top-0
          font-display font-extralight leading-none text-ink/[0.03]"
        style={{ fontSize: "28vw" }}
      >
        V
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="velora-eyebrow mb-8 md:mb-10"
        >
          The Philosophy
        </motion.span>

        <h2
          ref={headlineRef}
          className="font-display font-light text-ink flex flex-wrap gap-x-[0.22em] gap-y-1"
          style={{
            fontSize: "clamp(2.25rem, 4.8vw, 4.5rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1.06,
          }}
        >
          {["Every", "film", "is", "a"].map((word, i) => (
            <span key={i} className="manifesto-word inline-block">
              {word}
            </span>
          ))}
          <span
            className="manifesto-word inline-block"
            style={{ color: "var(--color-golden-warm)" }}
          >
            mirror.
          </span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-7 md:mt-9 max-w-xl text-ink-soft leading-[1.7] text-base md:text-lg"
        >
          Velora reads the moment, not just your mood. The right film is rarely the
          most popular — it is the one that finds you exactly where you are today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mt-12 pt-10
            border-t border-ink/10"
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <div
                className="font-display font-light"
                style={{
                  fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
                  color: "var(--color-golden-warm)",
                }}
              >
                {s.value}
              </div>
              <div className="text-xs tracking-[0.2em] uppercase text-ink-soft mt-2.5">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
