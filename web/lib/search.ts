import type { Movie } from "~/types/movie";

/** Movies whose title contains the query, ignoring case. */
export function searchMovies<T extends Movie>(movies: T[], query: string): T[] {
  const needle = query.trim().toLowerCase();

  return movies.filter((movie) => movie.title.toLowerCase().includes(needle));
}
