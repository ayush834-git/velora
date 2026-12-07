"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const FOOTER_LINKS = [
  { label: "Discover", href: "#curated" },
  { label: "Spin the Reel", href: "#spin" },
  { label: "Browse Films", href: "/browse" },
  { label: "My Watchlist", href: "/watchlist" },
  { label: "Essential Cinema", href: "#grid" },
];

export default function FooterScene() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-5%" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleAnchorClick = (hash: string) => {
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      ref={sectionRef}
      className="scene relative pt-20 md:pt-28 pb-16 md:pb-24 px-6 md:px-12 lg:px-16 overflow-hidden border-t border-ink/10"
      id="footer"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          opacity: bgOpacity,
          background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(201, 168, 76, 0.1), transparent 80%)",
        }}
      />
      <div className="absolute inset-0 z-0 velora-grain-local opacity-[0.12] pointer-events-none" />

      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 left-0 right-0 font-accent italic text-center text-ink/[0.03] leading-none overflow-hidden z-0"
        style={{
          fontSize: "20vw",
          transform: "translateY(18%)",
          WebkitTextStroke: "1px rgba(13,13,26,0.02)",
        }}
      >
        VELORA
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full mt-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-3xl md:text-4xl text-ink mb-5 font-light tracking-[0.22em] uppercase">
              Velora
            </h2>
            <p className="text-ink-soft text-base md:text-lg leading-[1.7] max-w-sm font-body">
              The reel has not ended. It never does. Every film is a life; every viewing, a rebirth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="velora-eyebrow mb-6">Explore</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("#") ? (
                    <button
                      type="button"
                      onClick={() => handleAnchorClick(item.href)}
                      className="text-base md:text-lg text-ink-soft hover:text-ink hover:translate-x-1 transition-all cursor-pointer py-1"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-block text-base md:text-lg text-ink-soft hover:text-ink hover:translate-x-1 transition-all py-1"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-10"
          >
            <div>
              <h3 className="velora-eyebrow mb-6">The ritual</h3>
              <blockquote
                className="font-display font-light text-ink italic leading-[1.35]"
                style={{ fontSize: "clamp(1.35rem, 2.2vw, 2rem)" }}
              >
                &ldquo;Today, fate chooses your film.&rdquo;
              </blockquote>
            </div>
            <div className="text-xs tracking-[0.16em] uppercase text-ink-soft font-mono">
              Powered by TMDB · © {new Date().getFullYear()} Velora
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
