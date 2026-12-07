"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Movie } from "@/types/movie";
import { getImageUrl } from "@/lib/tmdb";
import { IMAGE_SIZES, MOODS } from "@/lib/constants";
import BlurMaskText from "@/components/motion/BlurMaskText";
import SpotlightCard from "@/components/motion/SpotlightCard";
import HairlineRule from "@/components/motion/HairlineRule";
import DiagonalMaskWipe from "@/components/motion/DiagonalMaskWipe";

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
  backdropUrl,
  onSelect,
}: {
  mood: typeof MOODS[0];
  backdropUrl: string | null;
  onSelect: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group relative overflow-hidden rounded-2xl cursor-pointer text-left border border-[#1A1A2E]/15 bg-gradient-to-br from-[#1C1B2E] via-[#151424] to-[#0D0D1A] shadow-[0_12px_34px_rgba(26,26,46,0.14)] hover:border-[#C9A84C]/55 hover:-translate-y-0.5 hover:shadow-[0_24px_52px_rgba(26,26,46,0.26)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        height: "clamp(13.5rem, 20vw, 18rem)",
      }}
      data-cursor="EXPLORE"
    >
      <SpotlightCard
        className="h-full w-full"
        spotlightColor="rgba(201, 168, 76, 0.2)"
      >
        {/* Backdrop image with atmospheric dark scrim */}
        {backdropUrl && !imgError && (
          <div className="absolute inset-0">
            <Image
              src={backdropUrl}
              alt=""
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw"
              className="object-cover saturate-[0.72] contrast-[1.03] brightness-[0.82] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-hover:saturate-100 group-hover:brightness-[0.94]"
              onError={() => setImgError(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A]/90 via-[#0D0D1A]/35 to-[#0D0D1A]/15" />
          </div>
        )}

        {/* Label */}
        <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-7">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: mood.accentColor }}
            />
            <span className="text-[11px] font-mono font-normal uppercase tracking-[0.24em] text-[#F5F0E8]/75">
              Mood
            </span>
          </div>
          <h3 className="font-accent italic font-normal text-3xl md:text-[34px] leading-none mb-1.5 text-[#F5F0E8]">
            {mood.label}
          </h3>
          <p className="text-sm text-[#F5F0E8]/85 font-body font-light leading-snug">
            {mood.subtitle}
          </p>
        </div>
      </SpotlightCard>
    </button>
  );
}

export default function CuratedScene({ movies, onMoodSelect }: CuratedSceneProps) {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const usedPaths = new Set<string>();
  const moodBackdrops: Record<string, string | null> = {};
  for (const mood of MOODS) {
    const ids = MOOD_PREFERRED_IDS[mood.id] ?? [];
    let chosen: string | null = null;
    for (const id of ids) {
      const movie = movies.find((m) => m.id === id);
      if (movie?.backdrop_path && !usedPaths.has(movie.backdrop_path)) {
        chosen = movie.backdrop_path;
        usedPaths.add(movie.backdrop_path);
        break;
      }
    }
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
      className={`scene relative scroll-mt-24 flex flex-col items-center pt-28 md:pt-32 pb-20 md:pb-28 transition-all duration-500 ${
        isTransitioning ? "blur-sm scale-[1.02] opacity-80" : ""
      }`}
      id="curated"
    >
      {/* Section heading */}
      <div className="relative z-10 text-center mb-12 md:mb-16 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <span className="font-script text-[19px] sm:text-[21px] text-[#7A5913] block mb-1.5">
          choose the weather inside the room
        </span>
        <span className="velora-eyebrow mb-4 block">
          Curated Intelligence
        </span>
        <BlurMaskText
          text="What story are you craving?"
          as="h2"
          highlightWord="craving"
          highlightClassName="font-editorial italic font-normal text-[#8E6817]"
          className="velora-section-title font-light text-ink"
          style={{ fontSize: "var(--text-headline)" }}
          stagger={0.03}
        />
      </div>

      {/* Mood grid */}
      <DiagonalMaskWipe className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {MOODS.map((mood) => {
            const backdropUrl = moodBackdrops[mood.id]
              ? getImageUrl(moodBackdrops[mood.id]!, IMAGE_SIZES.backdrop.medium)
              : null;

            return (
              <MoodCard
                key={mood.id}
                mood={mood}
                backdropUrl={backdropUrl}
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
      </DiagonalMaskWipe>

      <HairlineRule className="mt-20 md:mt-24 w-full" />
    </section>
  );
}
