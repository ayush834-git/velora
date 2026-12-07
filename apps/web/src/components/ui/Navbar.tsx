'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import FilterPanel from './FilterPanel';
import MagneticButton from './MagneticButton';
import { RollArrow, RollText } from '@/components/motion/RollText';
import { useFilters } from '@/context/FilterContext';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export default function Navbar() {
  const [logoPeriodBounce, setLogoPeriodBounce] = useState(false);
  const { filters, setFilter, clearFilters } = useFilters();
  const scrollY = useScrollPosition();
  const scrolled = scrollY > 80;

  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const activeFilters = useMemo(
    () =>
      Object.entries(filters).filter(
        ([, value]) => Boolean(value) && value !== 'Any'
      ) as Array<[keyof typeof filters, string]>,
    [filters]
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className={`fixed left-0 right-0 z-50 flex flex-col items-center transition-all duration-400 ${scrolled ? 'top-3 px-4' : 'top-0 px-0'}`}
      >
        <nav
          aria-label="Main navigation"
          className={`w-full flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 md:px-12 rounded-full transition-all duration-400 ${scrolled
            ? 'py-2.5 border border-[rgba(201,168,76,0.22)] backdrop-blur-[20px] bg-[rgba(245,240,232,0.86)] shadow-[0_12px_36px_rgba(26,26,46,0.08)] max-w-4xl'
            : 'py-4 md:py-5'
          }`}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Velora — scroll to top"
            className="font-display tracking-[0.2em] sm:tracking-[0.26em] uppercase text-ink hover:text-golden-warm transition-colors relative flex items-center h-9 min-w-[84px] sm:min-w-[116px] shrink-0"
            data-cursor-hover
            onMouseEnter={() => setLogoPeriodBounce(true)}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {scrolled ? (
                <motion.span
                  key="v"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-2xl md:text-[28px] font-bold flex items-baseline whitespace-nowrap"
                >
                  V
                  <motion.span
                    className="text-[#C9A84C]"
                    animate={logoPeriodBounce ? { y: [0, 3, 0] } : {}}
                    transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
                    onHoverStart={() => setLogoPeriodBounce(true)}
                    onAnimationComplete={() => setLogoPeriodBounce(false)}
                  >
                    .
                  </motion.span>
                </motion.span>
              ) : (
                <motion.span
                  key="velora"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base sm:text-lg md:text-xl whitespace-nowrap"
                >
                  VELORA
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-5 md:gap-7">
            <button
              type="button"
              onClick={() => scrollToSection('curated')}
              className="velora-nav-link velora-roll-trigger hidden lg:inline-flex items-center min-h-[44px] text-xs font-light tracking-[0.2em] uppercase text-ink-soft hover:text-ink transition-colors whitespace-nowrap"
              data-cursor-hover
            >
              <RollText text="Discover" />
            </button>

            <Link
              href="/browse"
              className="velora-nav-link velora-roll-trigger hidden md:inline-flex items-center min-h-[44px] text-xs font-light tracking-[0.2em] uppercase text-ink-soft hover:text-ink transition-colors whitespace-nowrap"
              data-cursor-hover
            >
              <RollText text="Browse" />
            </Link>

            <button
              type="button"
              onClick={() => scrollToSection('spin')}
              className="velora-nav-link velora-roll-trigger hidden lg:inline-flex items-center min-h-[44px] text-xs font-light tracking-[0.2em] uppercase text-ink-soft hover:text-ink transition-colors whitespace-nowrap"
              data-cursor-hover
            >
              <RollText text="Spin" />
            </button>

            <Link
              href="/watchlist"
              className="velora-nav-link velora-roll-trigger hidden sm:inline-flex items-center min-h-[44px] text-xs font-light tracking-[0.2em] uppercase text-ink-soft hover:text-ink transition-colors whitespace-nowrap"
              data-cursor-hover
            >
              <RollText text="Watchlist" />
            </Link>

            <FilterPanel />

            <MagneticButton
              variant={scrolled ? 'gold' : 'ghost'}
              onClick={() => scrollToSection('spin')}
              className={`velora-roll-trigger btn-premium !px-4 sm:!px-6 !py-2 sm:!py-2.5 text-[11px] sm:text-xs uppercase font-normal tracking-[0.14em] sm:tracking-[0.16em] border border-[#9A7420]/30 text-[#1A1A2E] ${activeFilters.length > 0 ? 'ring-1 ring-[#C9A84C]/55 shadow-[0_0_24px_rgba(201,168,76,0.28)]' : ''}`}
              data-cursor="SPIN"
            >
              <RollText text="Spin Now" />
              <RollArrow className="hidden sm:inline-flex opacity-75" />
            </MagneticButton>
          </div>
        </nav>

        <AnimatePresence>
          {activeFilters.length > 0 && (
            <motion.div
              key="filter-bar"
              initial={{ opacity: 0, scaleY: 0.92, y: -6 }}
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={{ opacity: 0, scaleY: 0.92, y: -6 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              className={`w-full overflow-hidden origin-top transition-all duration-300 ${
                scrolled
                  ? 'mt-2 max-w-4xl rounded-2xl border border-[#C9A84C]/25 bg-[rgba(245,240,232,0.92)] backdrop-blur-md shadow-sm'
                  : 'border-y border-[#C9A84C]/20 bg-[rgba(245,240,232,0.88)] backdrop-blur-md'
              }`}
            >
              <div className="flex items-center gap-3 flex-wrap px-4 sm:px-6 md:px-12 py-2.5 min-h-[2.75rem] max-w-7xl mx-auto">
                <span className="text-xs tracking-[0.2em] uppercase text-ink-soft shrink-0">
                  Filtering by
                </span>
                {activeFilters.map(([key, value]) => (
                  <motion.button
                    key={key}
                    type="button"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setFilter(key, null)}
                    aria-label={`Remove filter ${value}`}
                    className="flex items-center gap-2 min-h-[32px] px-3.5 rounded-full bg-[#1A1A2E] text-[#F5F0E8] text-xs tracking-wide hover:bg-[#9A7420] transition-colors shrink-0"
                  >
                    <span>{value}</span>
                    <span aria-hidden="true" className="opacity-75 text-sm leading-none">×</span>
                  </motion.button>
                ))}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs tracking-[0.16em] uppercase text-ink-soft hover:text-ink transition-colors ml-auto min-h-[32px] px-2"
                >
                  Clear all
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
