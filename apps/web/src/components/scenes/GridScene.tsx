"use client";

import { Movie } from "@/types/movie";
import MovieCard from "@/components/ui/MovieCard";
import BlurMaskText from "@/components/motion/BlurMaskText";
import HairlineRule from "@/components/motion/HairlineRule";

const ESSENTIAL_IDS = [27205, 155, 278, 129, 496243, 680, 120, 603, 550, 13, 157336, 244786];

interface GridSceneProps {
  movies: Movie[];
  isLoading?: boolean;
  hasError?: boolean;
}

export default function GridScene({
  movies,
  isLoading = false,
  hasError = false,
}: GridSceneProps) {
  const skeletonCount = 8;

  return (
    <section
      className="scene relative scroll-mt-24 py-20 md:py-28"
      id="grid"
    >
      {/* Section heading */}
      <div className="relative z-10 px-6 md:px-12 lg:px-16 mb-10 md:mb-12 max-w-7xl mx-auto">
        <span className="font-script text-[18px] text-[#7A5913] block mb-1">
          hand-picked repertoire
        </span>
        <span className="velora-eyebrow mb-3 block">
          Essential Cinema
        </span>
        <BlurMaskText
          text="Continue Exploring"
          as="h2"
          highlightWord="Exploring"
          highlightClassName="font-editorial italic font-normal text-[#8E6817]"
          className="velora-section-title font-light text-ink"
          style={{ fontSize: "var(--text-headline)" }}
          splitBy="words"
        />
      </div>

      {/* Horizontal scroll */}
      <div className="velora-scroll-drift relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div
          className="scroll-container flex gap-5 md:gap-7 overflow-x-auto hide-scrollbar py-4 pr-8 snap-x snap-mandatory"
          style={{
            maskImage: "linear-gradient(to right, black, black 94%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, black, black 94%, transparent)",
          }}
        >
          {isLoading &&
            Array.from({ length: skeletonCount }).map((_, i) => {
              const isLarger = i % 3 === 1;
              return (
                <div
                  key={`skeleton-${i}`}
                  className="snap-center flex-shrink-0"
                >
                  <div
                    className="relative rounded-2xl bg-gradient-to-br from-cream-warm/80 to-cream animate-pulse overflow-hidden"
                    style={{
                      width: isLarger ? 260 : 220,
                      height: isLarger ? 390 : 330,
                      boxShadow: "0 10px 40px rgba(0,0,0,0.05), 0 2px 10px rgba(0,0,0,0.03)",
                    }}
                  >
                    <div className="absolute inset-0 shimmer" />
                  </div>
                </div>
              );
            })}

          {!isLoading &&
            movies.map((movie, i) => {
              const isLarger = i % 3 === 1;
              return (
                <div
                  key={movie.id}
                  className="snap-center flex-shrink-0"
                >
                  <MovieCard
                    movie={movie}
                    width={isLarger ? 260 : 220}
                    height={isLarger ? 390 : 330}
                    showInfo={true}
                    preferBackdrop={false}
                    isEssential={ESSENTIAL_IDS.includes(movie.id)}
                  />
                </div>
              );
            })}

          {!isLoading && movies.length === 0 && (
            <div className="w-full text-center py-16 text-ink-soft/70">
              {hasError ? "Could not load films right now." : "No films available."}
            </div>
          )}
        </div>
      </div>

      <HairlineRule className="mt-16 md:mt-20" />
    </section>
  );
}
