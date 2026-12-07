"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import HairlineRule from "@/components/motion/HairlineRule";
import { RollArrow, RollText } from "@/components/motion/RollText";

const FOOTER_LINKS = [
  { label: "Discover", href: "#curated" },
  { label: "Spin the Reel", href: "#spin" },
  { label: "Browse Films", href: "/browse" },
  { label: "My Watchlist", href: "/watchlist" },
  { label: "Essential Cinema", href: "#grid" },
];

export default function FooterScene() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      className="scene relative pt-20 md:pt-28 pb-16 md:pb-24 px-6 md:px-12 lg:px-16 overflow-hidden"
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

      <HairlineRule className="relative z-10 mb-14 md:mb-18" />

      <div className="relative z-10 max-w-7xl mx-auto w-full mt-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 pb-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl text-ink mb-5 font-light tracking-[0.24em] uppercase">
              Velora
            </h2>
            <p className="text-ink-soft font-light text-base leading-[1.7] max-w-sm font-body">
              The reel has not ended. It never does. Every film is a life; every viewing, a rebirth.
            </p>
            <p className="font-script text-[19px] text-[#7A5913] mt-4">
              for quiet evenings &amp; sudden convictions
            </p>
          </div>

          <div>
            <h3 className="velora-eyebrow mb-6">Explore</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("#") ? (
                    <button
                      type="button"
                      onClick={() => handleAnchorClick(item.href)}
                      className="velora-roll-trigger group inline-flex items-center gap-2 text-base text-ink-soft font-light hover:text-ink transition-colors cursor-pointer py-1"
                    >
                      <RollText text={item.label} />
                      <RollArrow className="text-[#9A7420] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="velora-roll-trigger group inline-flex items-center gap-2 text-base text-ink-soft font-light hover:text-ink transition-colors py-1"
                    >
                      <RollText text={item.label} />
                      <RollArrow className="text-[#9A7420] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-10">
            <div>
              <h3 className="velora-eyebrow mb-6">The ritual</h3>
              <blockquote
                className="font-editorial font-normal text-ink italic leading-[1.28]"
                style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)" }}
              >
                &ldquo;Today, fate chooses your film.&rdquo;
              </blockquote>
            </div>
            <div className="text-xs tracking-[0.18em] uppercase text-ink-soft font-mono">
              Powered by TMDB · © {new Date().getFullYear()} Velora
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
