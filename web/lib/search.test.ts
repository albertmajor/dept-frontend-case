import { describe, expect, it } from "vitest";

import { movies } from "./movies";
import { searchMovies } from "./search";

const titles = (query: string) =>
  searchMovies(movies, query).map((movie) => movie.title);

describe("searchMovies", () => {
  it("matches part of a title, ignoring case and outer spaces", () => {
    expect(titles("  pARK ")).toEqual(["Jurassic Park"]);
  });

  it("returns everything for an empty query", () => {
    expect(titles("")).toHaveLength(movies.length);
  });

  it("returns nothing when no title matches", () => {
    expect(titles("zzz")).toEqual([]);
  });
});
