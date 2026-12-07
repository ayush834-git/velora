"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Movie } from "@/types/movie";
import { getImageUrl } from "@/lib/tmdb";
import { IMAGE_SIZES, MOODS } from "@/lib/constants";
import AnimatedText from "@/components/ui/AnimatedText";

interface CuratedSceneProps {
  movies: Movie[];
  onMoodSelect?: (moodId: string, genreIds: number[]) => void;
}

const MOOD_PREFERRED_IDS: Record<string, number[]> = {
  "mind-bending": [157336, 11324, 49538, 68718],  // Interstellar, Shutter Island, X-Men: FC, Django
  "comfort":      [129, 372058, 12477, 10681],     // Spirited Away, Your Name, Grave of Fireflies, WALL-E
  "dark":         [155, 238, 769, 240],             // Dark Knight, Godfather, GoodFellas, Godfather II
  "romantic":     [19404, 13, 140607, 11036],       // DDLJ, Forrest Gump, The Notebook
  "epic":         [27205, 603, 569094, 120],        // Inception, The Matrix, Spider-Verse, LOTR
  "underrated":   [496243, 244786, 424, 637],       // Parasite, Whiplash, Schindler's, Life is Beautiful
};

function MoodCard({
  mood,
  index,
  backdropUrl,
  isInView,
  onSelect,
}: {
  mood: typeof MOODS[0];
  index: number;
  backdropUrl: string | null;
  isInView: boolean;
  onSelect: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.04, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className="mood-card group relative overflow-hidden rounded-2xl cursor-pointer text-left border border-[#1A1A2E]/15 bg-gradient-to-br from-[#1E1C34] via-[#161528] to-[#0E0E1B] shadow-[0_14px_38px_rgba(26,26,46,0.16)] transition-shadow duration-300 hover:shadow-[0_24px_56px_rgba(26,26,46,0.28)]"
      style={{
        height: "clamp(13.5rem, 20vw, 18rem)",
        "--mood-glow": `${mood.accentColor}30`,
      } as React.CSSProperties}
      data-cursor-hover
    >
      {/* Backdrop image with atmospheric dark scrim */}
      {backdropUrl && !imgError && (
        <div className="absolute inset-0">
          <Image
            src={backdropUrl}
            alt=""
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            onError={() => setImgError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A]/90 via-[#0D0D1A]/35 to-[#0D0D1A]/15" />
        </div>
      )}

      {/* Subtle accent glow */}
      <div
        className="absolute top-0 right-0 w-36 h-36 rounded-full opacity-20 group-hover:opacity-35 transition-opacity duration-500 -translate-y-1/2 translate-x-1/2 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${mood.accentColor}, transparent 70%)`,
        }}
      />

      {/* Label */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-7">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: mood.accentColor }}
          />
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#F5F0E8]/75">
            Mood
          </span>
        </div>
        <h3 className="font-display font-medium text-2xl md:text-[28px] leading-tight mb-1.5 text-[#F5F0E8]">
          {mood.label}
        </h3>
        <p className="text-sm md:text-[15px] text-[#F5F0E8]/85 font-body leading-snug">
          {mood.subtitle}
        </p>
      </div>
    </motion.button>
  );
}

export default function CuratedScene({ movies, onMoodSelect }: CuratedSceneProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.05 });
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const usedPaths = new Set<string>();
  const moodBackdrops: Record<string, string | null> = {};
  for (const mood of MOODS) {
    const ids = MOOD_PREFERRED_IDS[mood.id] ?? [];
    let chosen: string | null = null;
    // Try preferred IDs first
    for (const id of ids) {
      const movie = movies.find((m) => m.id === id);
      if (movie?.backdrop_path && !usedPaths.has(movie.backdrop_path)) {
        chosen = movie.backdrop_path;
        usedPaths.add(movie.backdrop_path);
        break;
      }
    }
    // Fallback: any movie matching the mood's genres with an unused backdrop
    if (!chosen) {
      const fallback = movies.find(
        (m) => m.backdrop_path &&
               !usedPaths.has(m.backdrop_path) &&
               m.genre_ids.some((g) => mood.genreIds.includes(g))
      );
      if (fallback?.backdrop_path) {
        chosen = fallback.backdrop_path;
        usedPaths.add(fallback.backdrop_path);
      }
    }
    moodBackdrops[mood.id] = chosen;
  }

  return (
    <section
      ref={sectionRef}
      className={`scene relative flex flex-col items-center py-20 md:py-28 transition-all duration-500 ${
        isTransitioning ? "blur-sm scale-[1.02] opacity-80" : ""
      }`}
      id="curated"
    >
      {/* Section heading */}
      <div className="relative z-10 text-center mb-12 md:mb-16 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="velora-eyebrow mb-4"
        >
          Curated Intelligence
        </motion.span>
        <AnimatedText
          text="What story are you craving?"
          className="velora-section-title font-display font-light text-ink"
          style={{ fontSize: "var(--text-headline)" }}
          delay={0.2}
          splitBy="words"
          as="h2"
        />
      </div>

      {/* Mood grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
        {MOODS.map((mood, i) => {
          const backdropUrl = moodBackdrops[mood.id]
            ? getImageUrl(moodBackdrops[mood.id]!, IMAGE_SIZES.backdrop.medium)
            : null;

          return (
            <MoodCard
              key={mood.id}
              mood={mood}
              index={i}
              backdropUrl={backdropUrl}
              isInView={isInView}
              onSelect={() => {
                if (onMoodSelect) onMoodSelect(mood.id, mood.genreIds);
                setIsTransitioning(true);
                setTimeout(() => {
                  router.push(`/browse?mood=${mood.id}&genres=${mood.genreIds.join(",")}`);
                }, 400);
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
