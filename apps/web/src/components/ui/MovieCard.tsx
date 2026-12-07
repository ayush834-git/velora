"use client";

import { motion } from "framer-motion";
import CinematicImage from "./CinematicImage";
import { BackendMovie, Movie } from "@/types/movie";
import { getBackdropPath, getMovieRating, getPosterPath } from "@/lib/movie-utils";

interface MovieCardProps {
  movie: Movie | BackendMovie;
  width?: number;
  height?: number;
  className?: string;
  showInfo?: boolean;
  preferBackdrop?: boolean;
  isEssential?: boolean;
  onClick?: () => void;
}

export default function MovieCard({
  movie,
  width = 260,
  height = 390,
  className = "",
  showInfo = true,
  preferBackdrop = false,
  isEssential = false,
  onClick,
}: MovieCardProps) {
  const posterPath = preferBackdrop
    ? getBackdropPath(movie) ?? getPosterPath(movie)
    : getPosterPath(movie);
  const rating = getMovieRating(movie);

  return (
    <motion.div
      layoutId={`movie-card-${movie.id}`}
      onClick={onClick}
      whileHover={{
        y: -5,
        scale: 1.02,
        boxShadow: "0 20px 48px rgba(26,26,46,0.16), 0 0 24px rgba(201,168,76,0.16)",
      }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      className={`floating-card relative group cursor-pointer overflow-hidden rounded-2xl ${className}`}
      style={{
        width,
        height,
        boxShadow: "0 8px 28px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.05)",
        transition: "transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s cubic-bezier(.2,.8,.2,1)",
      }}
      data-cursor-hover
    >
      <div className="h-full w-full saturate-[0.78] contrast-[0.98] sepia-[0.06] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:saturate-100 group-hover:contrast-100 group-hover:sepia-0">
        <CinematicImage
          path={posterPath}
          alt={movie.title}
          type="poster"
          fill
          className="rounded-2xl"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl bg-[#F5F0E8]/[0.08] mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
      />

      {isEssential && (
        <span className="absolute top-3 right-3 z-25 px-2.5 py-1 rounded-full bg-[#C9A84C]/92 text-[#1A1A2E] text-[10px] font-mono font-normal tracking-[0.16em] uppercase shadow-sm">
          Essential
        </span>
      )}

      <div className="absolute inset-0 z-20 rounded-2xl bg-gradient-to-t from-ink/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {showInfo && (
        <div className="absolute bottom-0 left-0 right-0 z-30 translate-y-4 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="truncate font-display text-sm font-semibold text-white">{movie.title}</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-xs text-golden-light">★ {rating.toFixed(1)}</span>
            <span className="text-xs text-white/75">{movie.release_date?.slice(0, 4)}</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
