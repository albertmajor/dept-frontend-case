import { describe, expect, it } from "vitest";

import type { Movie } from "~/types/movie";

import { similarMovies } from "./similar";

const movie = (id: number, voteAverage: number, genres: string[]): Movie => ({
  id,
  voteAverage,
  genres,
  title: String(id),
  overview: null,
  posterPath: null,
  backdropPath: null,
  releaseDate: null,
});

describe("similarMovies", () => {
  const source = movie(1, 5, ["Comedy", "Family"]);
  const all = [
    source,
    movie(2, 9, ["Comedy"]),
    movie(3, 6, ["Family", "Comedy"]),
    movie(4, 8, ["Family"]),
    movie(5, 10, ["Horror"]),
  ];

  it("ranks by shared genres, then rating, without itself or strangers", () => {
    expect(similarMovies(source, all).map((m) => m.id)).toEqual([3, 2, 4]);
  });

  it("respects the limit", () => {
    expect(similarMovies(source, all, 2)).toHaveLength(2);
  });
});
