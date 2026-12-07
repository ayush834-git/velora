"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Movie } from "@/types/movie";
import { getImageUrl } from "@/lib/tmdb";
import { IMAGE_SIZES } from "@/lib/constants";
import GlowButton from "@/components/ui/GlowButton";
import DiagonalMaskWipe from "@/components/motion/DiagonalMaskWipe";
import { RollArrow, RollText } from "@/components/motion/RollText";
import { getBackdropPath, getPosterPath } from "@/lib/movie-utils";
import { useFilters } from "@/context/FilterContext";
import { useTrailer } from "@/context/TrailerContext";

interface ResultSceneProps {
  movie: Movie | null;
  isTransitioning?: boolean;
  onSpinAgain?: () => void;
}

type WatchProvider = {
  provider_id: number;
  provider_name: string;
  logo_path: string | null;
};

type TmdbVideo = {
  key?: string;
  site?: string;
  type?: string;
  official?: boolean;
};

export default function ResultScene({ movie, isTransitioning = false, onSpinAgain }: ResultSceneProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });
  const [aiReason, setAiReason] = useState("");
  const [watchProviders, setWatchProviders] = useState<WatchProvider[]>([]);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const { filters } = useFilters();
  const { openTrailer } = useTrailer();

  const directBackdropPath = movie ? getBackdropPath(movie) : null;
  const backdropSourcePath = movie ? directBackdropPath ?? getPosterPath(movie) : null;
  const directBackdropUrl = movie?.backdrop && movie.backdrop.startsWith("http") ? movie.backdrop : null;
  const backdropSrc = backdropSourcePath
    ? getImageUrl(backdropSourcePath, IMAGE_SIZES.backdrop.large)
    : directBackdropUrl;
  const backdropBlur = backdropSourcePath ? getImageUrl(backdropSourcePath, "w92") : undefined;

  const posterPath = movie ? getPosterPath(movie) : null;
  const posterSrc = posterPath ? getImageUrl(posterPath, IMAGE_SIZES.poster.large) : null;
  const posterBlur = posterPath ? getImageUrl(posterPath, "w92") : undefined;
  const aiReasonChars = aiReason.split("");

  useEffect(() => {
    if (!movie?.id) return;

    let active = true;
    const year = movie.release_date?.slice(0, 4) ?? "";

    const loadMeta = async () => {
      try {
        const [reasonResponse, providersResponse, videosResponse] = await Promise.all([
          fetch("/api/film-reason", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: movie.title, year, filters }),
            cache: "no-store",
          }),
          fetch(`/api/watch-providers?id=${movie.id}&region=US`, { method: "GET", cache: "no-store" }),
          fetch(`/api/tmdb?action=videos&id=${movie.id}`, { method: "GET", cache: "no-store" }),
        ]);

        if (!active) return;

        const reasonJson = reasonResponse.ok ? await reasonResponse.json() : { reason: "" };
        const providersJson = providersResponse.ok ? await providersResponse.json() : { providers: [] };

        setAiReason(reasonJson.reason?.trim() ?? "");
        setWatchProviders(Array.isArray(providersJson.providers) ? providersJson.providers : []);

        if (!videosResponse.ok) {
          setTrailerKey(null);
          return;
        }

        const videosJson = await videosResponse.json();
        const videos: TmdbVideo[] = Array.isArray(videosJson.results) ? videosJson.results : [];
        const trailer =
          videos.find((v) => v.site === "YouTube" && v.type === "Trailer" && v.official) ??
          videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ??
          videos.find((v) => v.site === "YouTube" && v.type === "Teaser") ??
          videos.find((v) => v.site === "YouTube");

        setTrailerKey(trailer?.key ?? null);
      } catch {
        if (!active) return;
        setAiReason("");
        setWatchProviders([]);
        setTrailerKey(null);
      }
    };

    loadMeta();
    return () => {
      active = false;
    };
  }, [filters, movie?.id, movie?.release_date, movie?.title]);

  return (
    <section ref={sectionRef} id="movie-banner" className="scene scroll-mt-20 relative py-28 md:py-36 flex items-center overflow-hidden">
      <div id="result" className="absolute top-0 left-0 h-px w-px" />

      {/* Feathered vertical obsidian stage so top Spin & bottom Grid parchment melt seamlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[#0D0D1A]"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.92) 7%, #000 13%, #000 87%, rgba(0,0,0,0.92) 93%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.92) 7%, #000 13%, #000 87%, rgba(0,0,0,0.92) 93%, transparent 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-[34rem] w-[34rem] rounded-full opacity-35 mix-blend-soft-light z-[5]"
          style={{
            background: "radial-gradient(circle, rgba(201,168,76,0.52) 0%, transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-[7%] h-px z-10 bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[7%] h-px z-10 bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent"
        />

        {/* Cinematic Backdrop Image & Overlay */}
        {backdropSrc && (
          <motion.div
            className="absolute inset-0 z-0 origin-center"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={isInView && movie ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.03 }}
            transition={{
              opacity: { duration: 0.65, ease: "easeOut" },
              scale: { duration: 1.2, delay: 0.15, ease: "easeOut" },
            }}
          >
            <Image
              src={backdropSrc}
              alt=""
              fill
              priority
              sizes="100vw"
              placeholder={backdropBlur ? "blur" : "empty"}
              blurDataURL={backdropBlur}
              className="object-cover blur-[6px] saturate-[1.15] brightness-[0.35]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-[#0D0D1A]/65 to-[#0D0D1A]/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D1A]/85 via-[#0D0D1A]/35 to-transparent" />
            <div className="absolute inset-0 z-0 velora-grain-local" />
          </motion.div>
        )}
      </div>

      {/* Main Content Card */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16"
        animate={{ opacity: isTransitioning ? 0.45 : 1 }}
        transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] gap-10 md:gap-14 lg:gap-16 items-center">
          {/* Film Poster Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView && movie ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center md:justify-start"
          >
            <DiagonalMaskWipe>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative w-60 h-[22.5rem] md:w-72 md:h-[27rem] lg:w-80 lg:h-[30rem] rounded-2xl overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.65),0_0_0_1px_rgba(245,240,232,0.12)]"
              >
              {posterSrc ? (
                <Image
                  src={posterSrc}
                  alt={movie?.title ?? "Poster"}
                  fill
                  priority
                  sizes="(max-width: 768px) 60vw, (max-width: 1024px) 36vw, 320px"
                  placeholder={posterBlur ? "blur" : "empty"}
                  blurDataURL={posterBlur}
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full bg-cream-warm/20" />
              )}

              <div className="absolute top-0 right-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#F5F0E8]/25 to-transparent" />

              {/* Rating Badge */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-3.5 right-3.5 h-11 w-11 rounded-full bg-[#C9A84C] border border-[#F5F0E8]/30 text-[#1A1A2E] flex items-center justify-center text-sm font-semibold shadow-lg font-mono"
              >
                {(movie?.vote_average ?? 0).toFixed(1)}
              </motion.div>

              {isTransitioning && <div className="absolute inset-0 shimmer opacity-80" />}
              </motion.div>
            </DiagonalMaskWipe>
          </motion.div>

          {/* Film Details */}
          <div className="space-y-5 text-center md:text-left">
            {/* Header Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={isInView && movie ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/35 text-[#D8B968] text-xs font-mono uppercase tracking-[0.2em]"
            >
              <span>✦ Chosen Recommendation</span>
            </motion.div>

            {/* Title */}
            <h2
              className="text-[#F5F0E8] pb-[0.06em]"
              style={{
                fontFamily: "var(--font-editorial), var(--font-display), serif",
                fontWeight: 400,
                letterSpacing: "-0.025em",
                lineHeight: 1.04,
                fontSize: "clamp(2.5rem, 4.6vw, 4.25rem)",
              }}
            >
              <span className="inline-block">
                {movie?.title ?? "Loading Film"}
              </span>
            </h2>

            {/* Metadata Line */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={isInView && movie ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.45 }}
              className="text-[#F5F0E8]/75 uppercase text-xs tracking-[0.16em] font-mono flex items-center justify-center md:justify-start gap-2.5"
            >
              <span>{movie?.release_date?.slice(0, 4) ?? "----"}</span>
              <span className="text-[#F5F0E8]/35">•</span>
              <span>★ {(movie?.vote_average ?? 0).toFixed(1)}</span>
              <span className="text-[#F5F0E8]/35">•</span>
              <span>{movie?.original_language?.toUpperCase() ?? "--"}</span>
            </motion.div>

            {/* Overview */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView && movie ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.52 }}
              className="text-[#F5F0E8]/85 leading-[1.7] max-w-[560px] mx-auto md:mx-0 font-body text-base"
            >
              {movie?.overview ?? "Preparing your next cinematic pick..."}
            </motion.p>

            {/* AI Rationale Quote */}
            {aiReason && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={isInView && movie ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.65 }}
                className="max-w-[560px] mx-auto md:mx-0 mt-4 pl-5 border-l-2 border-[#C9A84C] relative"
              >
                <span className="font-script text-[18px] text-[#E6CA78]/90 block mb-1">
                  a note on tonight&apos;s pick
                </span>
                <p className="text-[#F5F0E8]/90 font-accent italic text-[1.05rem] leading-relaxed tracking-wide">
                  &ldquo;{aiReasonChars.map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : {}}
                      transition={{ duration: 0.08, delay: 0.65 + i * 0.01 }}
                    >
                      {char}
                    </motion.span>
                  ))}&rdquo;
                </p>
              </motion.div>
            )}

            {/* Actions & Watch Providers */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView && movie ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.72 }}
              className="pt-3"
            >
              <div className="flex items-center flex-wrap justify-center md:justify-start gap-3.5">
                <GlowButton
                  variant="primary"
                  className="velora-roll-trigger"
                  onClick={() => {
                    if (onSpinAgain) onSpinAgain();
                    else document.getElementById("spin")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <RollText text="Spin Again" />
                  <RollArrow className="opacity-80" />
                </GlowButton>

                {trailerKey && (
                  <GlowButton
                    variant="ghost"
                    onClick={() => openTrailer(trailerKey)}
                    className="velora-roll-trigger !border !border-[#F5F0E8]/30 !text-[#F5F0E8] hover:!border-[#C9A84C]/70 hover:!bg-[#F5F0E8]/10"
                    data-cursor="PLAY"
                  >
                    <RollText text="Play Trailer" />
                    <RollArrow direction="play" className="opacity-85" />
                  </GlowButton>
                )}

                {movie && (
                  <a
                    href={`https://www.themoviedb.org/movie/${movie.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="velora-roll-trigger inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-full bg-transparent border border-[#F5F0E8]/25 text-[#F5F0E8]/85 text-xs tracking-[0.14em] uppercase font-body font-medium hover:bg-[#F5F0E8]/10 hover:text-[#F5F0E8] transition-colors whitespace-nowrap"
                  >
                    <RollText text="View on TMDB" />
                    <RollArrow direction="up-right" className="opacity-75" />
                  </a>
                )}
              </div>

              {/* Streaming Providers */}
              {watchProviders.length > 0 && (
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-6">
                  <span className="text-[#F5F0E8]/70 text-xs uppercase tracking-[0.16em] font-mono">
                    Available on
                  </span>
                  {watchProviders.map((provider, i) =>
                    provider.logo_path ? (
                      <motion.div
                        key={provider.provider_id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView && movie ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.3, delay: 0.8 + i * 0.06 }}
                        className="h-8 w-8 rounded-lg overflow-hidden bg-[#F5F0E8]/10 ring-1 ring-[#F5F0E8]/25 hover:ring-[#C9A84C] transition-all duration-200 shadow-sm"
                        title={provider.provider_name}
                      >
                        <Image
                          src={getImageUrl(provider.logo_path, "w92")}
                          alt={provider.provider_name}
                          width={32}
                          height={32}
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    ) : (
                      <span key={provider.provider_id} className="text-[#F5F0E8]/75 text-xs px-2.5 py-1 bg-[#F5F0E8]/10 rounded-md font-body">
                        {provider.provider_name}
                      </span>
                    )
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
