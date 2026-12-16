import { describe, expect, it } from "vitest";

import { withRealArtwork } from "./artwork";
import { movies } from "./movies";

describe("withRealArtwork", () => {
  it("swaps images but never invents a missing one", () => {
    for (const movie of movies) {
      const real = withRealArtwork(movie);

      expect(real.posterPath === null).toBe(movie.posterPath === null);
      expect(real.backdropPath === null).toBe(movie.backdropPath === null);
    }
    expect(movies[0]?.posterPath).toContain("placehold.co");
    expect(withRealArtwork(movies[0]!).posterPath).toContain("wikimedia.org");
  });
});
