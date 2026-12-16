import backdrops from "~/data/backdrops.json";
import posters from "~/data/posters.json";
import type { Movie } from "~/types/movie";

/** Change to `false` to show the placeholders from the data by default. */
export const REAL_ARTWORK_BY_DEFAULT = true;

export const ARTWORK_COOKIE = "artwork";

const posterArt: Record<string, string> = posters;
const backdropArt: Record<string, string> = backdrops;

/**
 * Swaps the placeholders for real posters and backdrops. An image that is
 * missing in the data stays missing.
 */
export function withRealArtwork<T extends Movie>(movie: T): T {
  return {
    ...movie,
    posterPath: movie.posterPath && (posterArt[movie.id] ?? movie.posterPath),
    backdropPath:
      movie.backdropPath && (backdropArt[movie.id] ?? movie.backdropPath),
  };
}
