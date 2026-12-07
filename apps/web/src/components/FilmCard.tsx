'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { useWatchlist } from '@/hooks/useWatchlist';
import { getImageUrl } from '@/lib/tmdb';
import { IMAGE_SIZES } from '@/lib/constants';

interface Film {
  id: number;
  title: string;
  year: number;
  rating: number;
  poster_path: string;
  original_language: string;
}

interface FilmCardProps {
  film: Film;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export default function FilmCard({ film, onClick, className = '', style }: FilmCardProps) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { add, isInList } = useWatchlist();

  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden cursor-pointer flex-shrink-0 bg-[#1A1A2E] ${!style ? 'w-full aspect-[2/3]' : ''} ${className}`}
      style={style}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6, boxShadow: '0 24px 52px rgba(13,13,26,0.26), 0 0 0 1px rgba(201,168,76,0.28)' }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      data-cursor="EXPLORE"
    >
      {/* Poster */}
      <motion.div
        className="absolute inset-0"
        animate={{ scale: hovered ? 1.04 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {film.poster_path && !imgError ? (
          <Image
            src={getImageUrl(film.poster_path, IMAGE_SIZES.poster.medium)}
            alt={film.title}
            fill
            sizes="(max-width: 640px) 50vw, 220px"
            className="object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#232138] to-[#121322] flex items-center justify-center p-4 text-center">
            <span className="font-display text-sm text-[#F5F0E8]/70">{film.title}</span>
          </div>
        )}
      </motion.div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#121322]/85 via-[#121322]/15 to-transparent" />

      {/* Rating - bottom right */}
      <div className="absolute bottom-3 right-3 bg-[#C9A84C] rounded-full w-9 h-9 flex items-center justify-center shadow-sm">
        <span className="text-[11px] font-bold text-[#1A1A2E] font-[family-name:var(--font-numeral)]">
          {film.rating.toFixed(1)}
        </span>
      </div>

      {/* Year - bottom left */}
      <span className="absolute bottom-3.5 left-3.5 font-mono text-xs text-[#F5F0E8]/90 tracking-wider">
        {film.year}
      </span>

      {/* Hover reveal: title + language + watchlist add */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end p-3.5"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      >
        <p className="text-[#F5F0E8] text-sm font-medium mb-7 pr-8 leading-snug line-clamp-2">{film.title}</p>
        <span className="absolute top-3 right-3 bg-[#F5F0E8]/95 text-[#1A1A2E] font-mono text-[11px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
          {film.original_language}
        </span>

        {/* Watchlist add button */}
        <motion.button
          type="button"
          className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#1A1A2E]/75 backdrop-blur-sm border border-[#F5F0E8]/15 flex items-center justify-center text-[#F5F0E8] text-sm leading-none"
          whileTap={{ scale: 0.92 }}
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            add(film);
          }}
          aria-label={isInList(film.id) ? `In watchlist: ${film.title}` : `Add ${film.title} to watchlist`}
          title={isInList(film.id) ? 'Saved in watchlist' : 'Add to watchlist'}
        >
          {isInList(film.id) ? '✓' : '+'}
        </motion.button>
      </motion.div>

      {/* FATE GOLD border trace on hover - SVG overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ borderRadius: 16 }}>
        <motion.rect
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx="15"
          fill="none"
          stroke="#C9A84C"
          strokeWidth="1.5"
          pathLength={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: hovered ? 1 : 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </motion.div>
  );
}
