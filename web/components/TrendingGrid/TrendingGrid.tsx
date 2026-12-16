import type { CSSProperties } from "react";

import { MovieCard } from "~/components/MovieCard";
import type { Movie } from "~/types/movie";

export interface TrendingGridProps {
  movies: Movie[];
}

export function TrendingGrid({ movies }: TrendingGridProps) {
  if (movies.length === 0) {
    return <p className="text-sm text-muted">No trending movies right now.</p>;
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {movies.map((movie, index) => (
        <li
          key={movie.id}
          className="fade-in"
          style={
            { "--delay": `${60 + Math.min(index, 12) * 25}ms` } as CSSProperties
          }
        >
          <MovieCard movie={movie} />
        </li>
      ))}
    </ul>
  );
}
