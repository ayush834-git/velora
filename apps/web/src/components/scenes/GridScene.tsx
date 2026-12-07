"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Movie } from "@/types/movie";
import MovieCard from "@/components/ui/MovieCard";
import AnimatedText from "@/components/ui/AnimatedText";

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
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.05 });
  const skeletonCount = 8;

  return (
    <section
      ref={sectionRef}
      className="scene relative py-20 md:py-28"
      id="grid"
    >
      {/* Section heading */}
      <div className="relative z-10 px-6 md:px-12 lg:px-16 mb-10 md:mb-12 max-w-7xl mx-auto">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="velora-eyebrow mb-3"
        >
          More Films
        </motion.span>
        <AnimatedText
          text="Continue Exploring"
          className="velora-section-title font-display font-light text-ink"
          style={{ fontSize: "var(--text-headline)" }}
          splitBy="words"
          as="h2"
        />
      </div>

      {/* Horizontal scroll */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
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
                <motion.div
                  key={`skeleton-${i}`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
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
                </motion.div>
              );
            })}

          {!isLoading &&
            movies.map((movie, i) => {
              const isLarger = i % 3 === 1;
              return (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.42,
                    delay: Math.min(i * 0.03, 0.15),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="snap-center flex-shrink-0"
                >
                  <MovieCard
                    movie={movie}
                    width={isLarger ? 260 : 220}
                    height={isLarger ? 390 : 330}
                    showInfo={true}
                    preferBackdrop={false}
                  />
                </motion.div>
              );
            })}

          {!isLoading && movies.length === 0 && (
            <div className="w-full text-center py-16 text-ink-soft/70">
              {hasError ? "Could not load films right now." : "No films available."}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
