import type { ImageLoaderProps } from "next/image";

/**
 * Valid TMDB CDN widths in ascending order.
 * Routing `<Image>` directly to image.tmdb.org avoids Vercel `/_next/image`
 * transformations while preserving responsive `srcset` generation.
 */
const TMDB_WIDTHS = [92, 154, 185, 300, 342, 500, 780, 1280] as const;
const TMDB_PATH_REGEX = /^(https:\/\/image\.tmdb\.org\/t\/p\/)(?:original|w\d+)(\/.+)$/;

function pickTmdbWidth(requestedWidth: number): number {
  for (const width of TMDB_WIDTHS) {
    if (width >= requestedWidth) return width;
  }
  return TMDB_WIDTHS[TMDB_WIDTHS.length - 1];
}

export default function tmdbImageLoader({ src, width }: ImageLoaderProps): string {
  const match = src.match(TMDB_PATH_REGEX);
  if (match) {
    const tmdbWidth = pickTmdbWidth(width);
    return `${match[1]}w${tmdbWidth}${match[2]}`;
  }

  if (src.startsWith("/")) {
    const separator = src.includes("?") ? "&" : "?";
    return `${src}${separator}w=${width}`;
  }

  return src;
}
