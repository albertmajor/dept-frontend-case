import type { Movie } from "~/types/movie";

/** Movies sharing genres with this one: most shared first, then best rated. */
export function similarMovies(movie: Movie, all: Movie[], limit = 6): Movie[] {
  const genres = new Set(movie.genres);
  const shared = (other: Movie) =>
    other.genres?.filter((genre) => genres.has(genre)).length ?? 0;

  return all
    .filter((other) => other.id !== movie.id && shared(other) > 0)
    .sort((a, b) => shared(b) - shared(a) || b.voteAverage - a.voteAverage)
    .slice(0, limit);
}
