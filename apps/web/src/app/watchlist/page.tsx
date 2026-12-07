'use client';

import { useWatchlist } from '@/hooks/useWatchlist';
import FilmCard from '@/components/FilmCard';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import MagneticButton from '@/components/ui/MagneticButton';

export default function WatchlistPage() {
  const { list, remove } = useWatchlist();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-cream flex flex-col justify-between">
      {/* ─── Header bar ─── */}
      <header className="sticky top-0 z-50 bg-cream/92 backdrop-blur-xl border-b border-ink/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16 py-3.5 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center min-h-[44px] font-display text-xs md:text-sm tracking-[0.22em] uppercase text-ink hover:text-golden-warm transition-colors whitespace-nowrap"
          >
            <span className="sm:hidden">← VELORA</span>
            <span className="hidden sm:inline">← Back to VELORA</span>
          </Link>

          <h1 className="hidden sm:block font-display font-light text-lg md:text-xl tracking-tight text-ink">
            My Watchlist
          </h1>

          <MagneticButton
            onClick={() => router.push('/browse')}
            className="btn-primary !px-5 !py-2.5"
            data-cursor="EXPLORE"
          >
            Browse Films
          </MagneticButton>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* ─── Hero header ─── */}
        <section className="relative py-14 md:py-20 text-center px-6 md:px-12 lg:px-16 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="velora-eyebrow mb-4">
              Saved Films
            </span>
            <h2
              className="velora-section-title font-display font-light text-ink"
              style={{ fontSize: "var(--text-headline)" }}
            >
              A quiet place for the films that stay with you.
            </h2>
            <p className="mt-5 text-ink-soft font-body max-w-md mx-auto leading-[1.7] text-base">
              {list.length === 0
                ? "Every unforgettable journey begins with a single discovery."
                : `${list.length} ${list.length === 1 ? "film" : "films"} saved for your next viewing.`}
            </p>
          </motion.div>
        </section>

        {/* ─── Content ─── */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pb-20">
          {list.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl mx-auto text-center py-12 sm:py-14 px-6 sm:px-10 rounded-2xl border border-[#1A1A2E]/10 bg-[#FAF6EE]/85 backdrop-blur-sm shadow-[0_14px_40px_rgba(26,26,46,0.05)]"
            >
              {/* Decorative Reel Icon */}
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#C9A84C]/14 border border-[#9A7420]/25 flex items-center justify-center text-[#9A7420]">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.4}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-8.625 1.125v-3.375c0-.621.504-1.125 1.125-1.125h17.25c.621 0 1.125.504 1.125 1.125v3.375m0 0a1.125 1.125 0 01-1.125 1.125m1.125-1.125h-7.5c-.621 0-1.125-.504-1.125-1.125m0 1.125v-3.375m-3.75 3.375v-3.375m0 3.375h3.75m-3.75 0h-7.5m11.25 0h-3.75m3.75 0V15m-3.75 0V15" />
                </svg>
              </div>

              <h3 className="font-display font-normal text-2xl text-ink mb-2">
                No films saved yet.
              </h3>
              <p className="text-ink-soft font-body text-sm max-w-sm mx-auto mb-8 leading-[1.7]">
                Your collection is ready. Explore curated collections or spin the reel for immediate recommendations.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <MagneticButton
                  onClick={() => router.push('/browse')}
                  className="w-full sm:w-auto !bg-none !bg-transparent border border-[#1A1A2E]/22 !text-[#1A1A2E] !shadow-none hover:!bg-white/60"
                  data-cursor="EXPLORE"
                >
                  Browse Films
                </MagneticButton>
                <MagneticButton
                  onClick={() => router.push('/#spin')}
                  className="w-full sm:w-auto btn-primary"
                  data-cursor="SPIN"
                >
                  Spin the Reel
                </MagneticButton>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5 md:gap-6">
              {list.map((film, i) => (
                <motion.div
                  key={film.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(i * 0.04, 0.4),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative"
                >
                  <a
                    href={`https://www.themoviedb.org/movie/${film.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block outline-none focus-visible:ring-2 focus-visible:ring-[#9A7420] rounded-2xl"
                  >
                    <FilmCard film={{ ...film, original_language: 'en' }} />
                  </a>
                  <button
                    type="button"
                    onClick={() => remove(film.id)}
                    className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-[#1A1A2E]/75 backdrop-blur-md
                      text-[#F5F0E8] hover:bg-[#991b1b]
                      flex items-center justify-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100
                      transition-all duration-200 cursor-pointer border border-[#F5F0E8]/20 shadow-md"
                    aria-label={`Remove ${film.title} from watchlist`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ─── Footer ─── */}
      <footer className="border-t border-ink/10 py-8 text-center bg-cream-warm/25 px-6">
        <p className="text-ink-soft text-xs tracking-[0.18em] uppercase font-mono">
          Powered by TMDB · VELORA
        </p>
      </footer>
    </div>
  );
}
