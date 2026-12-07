"use client";

import { useEffect, useState, useRef, useCallback, Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import FilmCard from "@/components/FilmCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { DEMO_MOVIES } from "@/lib/constants";

type TmdbMovie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
  original_language: string;
};

const GENRE_ROWS = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 27, name: "Horror" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
  { id: 53, name: "Thriller" },
  { id: 16, name: "Animation" },
  { id: 99, name: "Documentary" },
  { id: 14, name: "Fantasy" },
  { id: 80, name: "Crime" },
  { id: 10751, name: "Family" },
];

function SkeletonCard() {
  return (
    <div
      className="flex-shrink-0 rounded-2xl bg-gradient-to-br from-cream-warm/80 to-cream overflow-hidden relative shadow-sm"
      style={{ width: 220, height: 330 }}
    >
      <div className="absolute inset-0 shimmer" />
    </div>
  );
}

function ScrollButton({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="w-9 h-9 rounded-full bg-[#F5F0E8] border border-ink/10 flex items-center justify-center text-ink-soft hover:text-golden-warm shadow-sm hover:border-golden-warm/40 transition-all duration-200 cursor-pointer"
      aria-label={`Scroll ${direction}`}
      data-cursor-hover
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        {direction === "left" ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        )}
      </svg>
    </motion.button>
  );
}

function GenreRow({ genre }: { genre: (typeof GENRE_ROWS)[number] }) {
  const [movies, setMovies] = useState<TmdbMovie[]>(() =>
    DEMO_MOVIES.filter((m) => (m.genre_ids as readonly number[]).includes(genre.id))
  );
  const [isLoading, setIsLoading] = useState(
    () => DEMO_MOVIES.filter((m) => (m.genre_ids as readonly number[]).includes(genre.id)).length === 0
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    const fetchGenre = async () => {
      try {
        const [res1, res2] = await Promise.all([
          fetch(`/api/tmdb?action=discover&genres=${genre.id}&page=1`),
          fetch(`/api/tmdb?action=discover&genres=${genre.id}&page=2`),
        ]);

        if (!active) return;

        const [data1, data2] = await Promise.all([
          res1.ok ? res1.json() : { results: [] },
          res2.ok ? res2.json() : { results: [] },
        ]);

        const all = [
          ...((data1.results ?? []) as TmdbMovie[]),
          ...((data2.results ?? []) as TmdbMovie[]),
        ];

        const seen = new Set<number>();
        const deduped = all.filter((movie) => {
          if (!movie.poster_path || seen.has(movie.id)) return false;
          seen.add(movie.id);
          return true;
        });

        if (deduped.length > 0) {
          setMovies(deduped);
        }
      } catch {
        // Keep seeded demo collection when TMDB token is unavailable locally
      } finally {
        if (active) setIsLoading(false);
      }
    };

    fetchGenre();
    return () => {
      active = false;
    };
  }, [genre.id]);

  const scroll = useCallback((direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const amount = scrollRef.current.clientWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  }, []);

  if (!isLoading && movies.length === 0) {
    return null;
  }

  return (
    <section className="mb-14 md:mb-18 relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
      {/* Row Section Header */}
      <div className="border-b border-ink/10 pb-3.5 flex items-center justify-between gap-4 mb-6">
        <div className="flex items-baseline flex-wrap gap-2.5">
          <span className="text-xs uppercase tracking-[0.22em] text-golden-warm font-mono font-medium">
            Genre Collection
          </span>
          <span className="text-ink/30" aria-hidden="true">·</span>
          <h2
            className="font-display font-light text-2xl md:text-3xl text-ink tracking-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            {genre.name}
          </h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <ScrollButton direction="left" onClick={() => scroll("left")} />
          <ScrollButton direction="right" onClick={() => scroll("right")} />
        </div>
      </div>

      {/* Carousel Wrapper */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-5 md:gap-6 overflow-x-auto hide-scrollbar pt-2 pb-6 pr-8 scroll-smooth relative z-10"
          style={{
            maskImage: "linear-gradient(to right, black, black 94%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, black, black 94%, transparent)",
          }}
        >
          {isLoading && Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={`skel-${i}`} />)}

          {!isLoading &&
            movies.map((movie, i) => (
              <motion.a
                key={movie.id}
                href={`https://www.themoviedb.org/movie/${movie.id}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.3), ease: [0.16, 1, 0.3, 1] }}
                className="flex-shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[#9A7420] rounded-2xl block"
              >
                <FilmCard
                  film={{
                    id: movie.id,
                    title: movie.title,
                    year: parseInt(movie.release_date?.slice(0, 4) || "0", 10) || new Date().getFullYear(),
                    rating: movie.vote_average,
                    poster_path: movie.poster_path || "",
                    original_language: movie.original_language || "en",
                  }}
                  style={{ width: 210, height: 315 }}
                />
              </motion.a>
            ))}

          {!isLoading && movies.length === 0 && (
            <div className="w-full text-center py-10 text-ink-soft font-body text-sm">
              No films found in this collection.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function BrowseContent() {
  const router = useRouter();
  const params = useSearchParams();
  const mood = params.get("mood");
  const genresParam = params.get("genres");

  const activeGenreIds = genresParam ? genresParam.split(",").map(Number) : null;
  const displayGenres = activeGenreIds
    ? GENRE_ROWS.filter((genre) => activeGenreIds.includes(genre.id))
    : GENRE_ROWS;

  return (
    <div className="min-h-screen bg-cream isolate flex flex-col justify-between">
      {/* Main Sticky Header */}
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
            {mood ? "Curated Selection" : "Browse Films"}
          </h1>

          <MagneticButton
            onClick={() => router.push("/#spin")}
            className="btn-primary !px-5 !py-2.5"
            data-cursor="SPIN"
          >
            Spin Now
          </MagneticButton>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section className="relative py-14 md:py-20 text-center px-6 md:px-12 lg:px-16 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="velora-eyebrow mb-4">
              {mood ? "Tailored for you" : "Cinema Library"}
            </span>
            <h2
              className="velora-section-title font-display font-light text-ink capitalize"
              style={{ fontSize: "var(--text-headline)" }}
            >
              {mood ? `${mood.replace("-", " ")} Collection` : "Explore by Genre"}
            </h2>
            <p className="mt-5 text-ink-soft font-body max-w-lg mx-auto leading-[1.7] text-base">
              {mood
                ? "Discover films that match your exact craving right now. A handpicked selection for your mood."
                : "Dive into curated collections across every genre. Discover your next favorite film from timeless masterpieces to hidden gems."}
            </p>
          </motion.div>
        </section>

        {/* Genre Collections */}
        <div className="pb-16">
          {displayGenres.map((genre) => (
            <GenreRow key={genre.id} genre={genre} />
          ))}
          {displayGenres.length === 0 && (
            <div className="text-center py-20 text-ink-soft font-body">
              No genres found for this selection.
            </div>
          )}
        </div>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-ink/10 py-8 text-center bg-cream-warm/25 px-6">
        <p className="text-ink-soft text-xs tracking-[0.18em] uppercase font-mono">
          Powered by TMDB · VELORA
        </p>
      </footer>
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-cream" />}>
      <BrowseContent />
    </Suspense>
  );
}
