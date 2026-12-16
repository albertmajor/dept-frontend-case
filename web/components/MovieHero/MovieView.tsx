import { MoreInfo } from "~/components/MoreInfo/MoreInfo";
import { TrendingGrid } from "~/components/TrendingGrid";
import { TrailerProvider } from "~/components/Trailer/Trailer";
import { Videos } from "~/components/Videos/Videos";
import type { Movie, MovieDetail } from "~/types/movie";

import { MovieHero } from "./MovieHero";

export function MovieView({
  movie,
  similar = [],
}: {
  movie: MovieDetail;
  similar?: Movie[];
}) {
  return (
    <TrailerProvider movieTitle={movie.title}>
      <MovieHero movie={movie} />
      <div
        style={{ animationDelay: "240ms" }}
        className="fade-in mx-auto flex max-w-[1264px] flex-col gap-10 pt-10 pb-14 md:gap-16 md:px-8 md:pt-16 md:pb-24"
      >
        <Videos videos={movie.videos} />
        <MoreInfo movie={movie} />
        {similar.length > 0 && (
          <section
            aria-labelledby="similar-title"
            className="flex flex-col gap-4 px-5 md:gap-6 md:px-0"
          >
            <h2
              id="similar-title"
              className="text-[22px] font-bold md:text-[26px]"
            >
              More like this
            </h2>
            <TrendingGrid movies={similar} />
          </section>
        )}
      </div>
    </TrailerProvider>
  );
}
