import "server-only";

import { cookies } from "next/headers";

import {
  ARTWORK_COOKIE,
  REAL_ARTWORK_BY_DEFAULT,
  withRealArtwork,
} from "~/lib/artwork";
import type { Movie } from "~/types/movie";

/** Returns a function that applies this visitor's artwork choice to a movie. */
export async function artworkChoice() {
  const choice = (await cookies()).get(ARTWORK_COOKIE)?.value;
  const real = choice ? choice === "real" : REAL_ARTWORK_BY_DEFAULT;

  return <T extends Movie>(movie: T): T =>
    real ? withRealArtwork(movie) : movie;
}
