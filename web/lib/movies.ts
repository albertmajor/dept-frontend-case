import data from "~/data/movies.json";
import type { MovieDetail } from "~/types/movie";

// Typed assignment rather than a cast, so `pnpm typecheck` fails if the data
// stops matching the type.
export const movies: MovieDetail[] = data;

export function findMovie(id: string): MovieDetail | undefined {
  return movies.find((movie) => String(movie.id) === id);
}
