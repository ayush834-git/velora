"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Movie } from "@/types/movie";
import { getImageUrl } from "@/lib/tmdb";
import { IMAGE_SIZES } from "@/lib/constants";

// TMDB IDs of essential films to prioritise in the carousel
const ESSENTIAL_IDS = [238, 278, 240, 424, 389, 129, 155, 550, 637, 13];

interface Props {
  movies: Movie[];
}

export default function DirectorPicksScene({ movies }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  const essentials = movies.filter((m) => ESSENTIAL_IDS.includes(m.id));
  const topRated = movies.filter(
    (m) => !ESSENTIAL_IDS.includes(m.id) && m.vote_average >= 8.0
  );
  const picks = [...essentials, ...topRated].slice(0, 20);

  return (
    <section ref={ref} className="relative overflow-hidden py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 mb-10 md:mb-12 flex items-end justify-between gap-4">
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="velora-eyebrow mb-3"
          >
            Essential Cinema
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.12, duration: 0.5 }}
            className="velora-section-title font-display font-light text-ink"
            style={{ fontSize: "var(--text-headline)" }}
          >
            Films that define a genre
          </motion.h2>
        </div>
        <span className="hidden md:block text-xs uppercase tracking-[0.18em] text-ink-soft shrink-0">
          Scroll to explore →
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div
          className="overflow-x-auto hide-scrollbar snap-x snap-mandatory"
          style={{
            maskImage: "linear-gradient(to right, black, black 94%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, black, black 94%, transparent)",
          }}
        >
          <motion.div className="flex gap-5 pb-4 w-max pr-8">
            {picks.map((movie, i) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, x: 24 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  delay: Math.min(i * 0.03, 0.15),
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, scale: 1.015 }}
                className="relative flex-shrink-0 rounded-2xl overflow-hidden group shadow-[0_12px_32px_rgba(26,26,46,0.14)]"
                style={{
                  width: "clamp(165px, 15vw, 220px)",
                  aspectRatio: "2/3",
                  scrollSnapAlign: "start",
                }}
              >
                {movie.poster_path ? (
                  <Image
                    src={getImageUrl(movie.poster_path, IMAGE_SIZES.poster.medium)}
                    alt={movie.title}
                    fill
                    sizes="(max-width: 768px) 42vw, 220px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="w-full h-full bg-cream-warm" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A]/90 via-[#0D0D1A]/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <div className="text-xs tracking-[0.14em] uppercase text-[#D8B968] font-mono mb-1.5">
                    ★ {movie.vote_average.toFixed(1)}
                  </div>
                  <div className="font-display text-[#F5F0E8] text-base font-normal leading-snug line-clamp-2">
                    {movie.title}
                  </div>
                  <div className="text-[#F5F0E8]/70 text-xs mt-1 font-mono">
                    {movie.release_date?.slice(0, 4)}
                  </div>
                </div>
                {ESSENTIAL_IDS.includes(movie.id) && (
                  <div
                    className="absolute top-3 right-3 px-2.5 py-1 rounded-full
                      bg-[#C9A84C] text-[#1A1A2E] text-[11px] font-medium
                      tracking-[0.14em] uppercase shadow-sm"
                  >
                    Essential
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
