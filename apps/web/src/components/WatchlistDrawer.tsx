'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { useWatchlist } from '@/hooks/useWatchlist';
import { useScrollLock } from '@/hooks/useScrollLock';
import { getImageUrl } from '@/lib/tmdb';
import { IMAGE_SIZES } from '@/lib/constants';
import SlidingCounter from '@/components/motion/SlidingCounter';

export default function WatchlistDrawer() {
  const [open, setOpen] = useState(false);
  const { list, remove, count } = useWatchlist();
  useScrollLock(open);

  return (
    <>
      {/* Floating trigger - bottom right */}
      <motion.button
        type="button"
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[4000] w-12 h-12 rounded-full bg-[#1A1A2E] text-[#F5F0E8] border border-[#C9A84C]/50 flex items-center justify-center shadow-[0_12px_32px_rgba(26,26,46,0.28)] hover:bg-[#9A7420] transition-colors"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen(true)}
        data-cursor="LIST"
        aria-label={`Open watchlist (${count} films)`}
      >
        <svg className="w-5 h-5 text-[#C9A84C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
        </svg>
        {count > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#C9A84C] text-[#1A1A2E] text-[11px] font-medium flex items-center justify-center font-mono">
            <SlidingCounter value={count} />
          </span>
        )}
      </motion.button>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[4001] bg-[#1A1A2E]/35 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              aria-label="My Watchlist drawer"
              data-lenis-prevent
              className="fixed right-0 top-0 bottom-0 z-[4002] w-full max-w-[380px] bg-[#F5F0E8] border-l border-[#1A1A2E]/10 shadow-2xl flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="p-6 border-b border-[rgba(26,26,46,0.1)] flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl text-[#1A1A2E] font-light">
                    My Watchlist
                  </h2>
                  <p className="font-mono text-xs text-ink-soft tracking-[0.16em] uppercase mt-1 flex items-center gap-1.5">
                    <SlidingCounter value={count} />
                    <span>film{count !== 1 ? 's' : ''} saved</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close watchlist drawer"
                  className="w-10 h-10 rounded-full border border-[#1A1A2E]/12 text-ink-soft hover:text-ink hover:border-[#1A1A2E]/30 flex items-center justify-center transition-colors shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div data-lenis-prevent className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-2.5">
                <AnimatePresence>
                  {list.length === 0 && (
                    <p className="text-center text-ink-soft mt-12 font-mono text-xs tracking-wider px-4 leading-relaxed">
                      Fate has chosen nothing yet.
                    </p>
                  )}
                  {list.map((film) => (
                    <motion.div
                      key={film.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-3 items-center p-2.5 rounded-xl hover:bg-[#1A1A2E]/5 transition-colors group"
                    >
                      <div className="relative w-12 h-[72px] rounded-lg overflow-hidden flex-shrink-0">
                        {film.poster_path ? (
                          <Image
                            src={getImageUrl(film.poster_path, IMAGE_SIZES.poster.small)}
                            alt={film.title}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-cream-warm" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[#1A1A2E] text-sm truncate">{film.title}</p>
                        <p className="font-mono text-xs text-ink-soft tracking-wider mt-0.5">
                          {film.year} · ★ {film.rating.toFixed(1)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(film.id)}
                        className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity w-9 h-9 rounded-full flex items-center justify-center text-ink-soft hover:text-[#1A1A2E] hover:bg-[#1A1A2E]/10"
                        aria-label={`Remove ${film.title}`}
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
