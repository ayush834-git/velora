"use client";
import Image from "next/image";
import { Movie } from "@/types/movie";
import { getImageUrl } from "@/lib/tmdb";
import { IMAGE_SIZES } from "@/lib/constants";
import BlurMaskText from "@/components/motion/BlurMaskText";
import HairlineRule from "@/components/motion/HairlineRule";
import { RollArrow } from "@/components/motion/RollText";

// TMDB IDs of essential films to prioritise in the carousel
const ESSENTIAL_IDS = [238, 278, 240, 424, 389, 129, 155, 550, 637, 13];

interface Props {
  movies: Movie[];
}

export default function DirectorPicksScene({ movies }: Props) {
  const essentials = movies.filter((m) => ESSENTIAL_IDS.includes(m.id));
  const topRated = movies.filter(
    (m) => !ESSENTIAL_IDS.includes(m.id) && m.vote_average >= 8.0
  );
  const picks = [...essentials, ...topRated].slice(0, 20);

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 mb-10 md:mb-12 flex items-end justify-between gap-4">
        <div>
          <span className="velora-eyebrow mb-3 block">
            Essential Cinema
          </span>
          <BlurMaskText
            text="Films that define a genre"
            as="h2"
            highlightWord="define"
            highlightClassName="font-editorial italic font-normal text-[#8E6817]"
            className="velora-section-title font-light text-ink"
            style={{ fontSize: "var(--text-headline)" }}
            stagger={0.03}
          />
        </div>
        <span className="velora-roll-trigger hidden md:inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.22em] text-ink-soft shrink-0">
          <span>Scroll to explore</span>
          <RollArrow />
        </span>
      </div>

      <div className="velora-scroll-drift max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div
          className="overflow-x-auto hide-scrollbar snap-x snap-mandatory"
          style={{
            maskImage: "linear-gradient(to right, black, black 94%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, black, black 94%, transparent)",
          }}
        >
          <div className="flex gap-5 pb-4 w-max pr-8">
            {picks.map((movie) => (
              <div
                key={movie.id}
                className="relative flex-shrink-0 rounded-2xl overflow-hidden group border border-[#1A1A2E]/10 hover:border-[#C9A84C]/65 shadow-[0_12px_32px_rgba(26,26,46,0.12)] hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  width: "clamp(165px, 15vw, 220px)",
                  aspectRatio: "2/3",
                  scrollSnapAlign: "start",
                }}
                data-cursor="EXPLORE"
              >
                {movie.poster_path ? (
                  <Image
                    src={getImageUrl(movie.poster_path, IMAGE_SIZES.poster.medium)}
                    alt={movie.title}
                    fill
                    sizes="(max-width: 768px) 42vw, 220px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                ) : (
                  <div className="w-full h-full bg-cream-warm" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A]/90 via-[#0D0D1A]/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <div className="text-xs tracking-[0.16em] uppercase text-[#D8B968] font-mono mb-1.5">
                    ★ {movie.vote_average.toFixed(1)}
                  </div>
                  <div className="font-display text-[#F5F0E8] text-lg font-light leading-snug line-clamp-2">
                    {movie.title}
                  </div>
                  <div className="text-[#F5F0E8]/70 text-xs mt-1 font-mono">
                    {movie.release_date?.slice(0, 4)}
                  </div>
                </div>
                {ESSENTIAL_IDS.includes(movie.id) && (
                  <div
                    className="absolute top-3 right-3 px-2.5 py-1 rounded-full
                      bg-[#C9A84C]/95 text-[#1A1A2E] text-[10px] font-mono font-normal
                      tracking-[0.16em] uppercase shadow-sm"
                  >
                    Essential
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <HairlineRule className="mt-20 md:mt-24" />
    </section>
  );
}
