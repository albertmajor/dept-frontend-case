import { PlayIcon, StarIcon } from "~/components/Icons";
import { SafeImage } from "~/components/SafeImage/SafeImage";
import { SaveButton } from "~/components/MyList/SaveButton";
import { TrailerButton } from "~/components/Trailer/Trailer";
import { cn } from "~/lib/cn";
import { formatRuntime, pickTrailer } from "~/lib/format";
import type { MovieDetail } from "~/types/movie";

function Rating({ value, className }: { value: number; className?: string }) {
  return (
    <p className={cn("items-center gap-1.5", className)}>
      <StarIcon className="size-4.5 text-accent-400" />
      <span aria-hidden="true" className="flex items-baseline">
        <span className="text-[17px] font-bold md:text-[15px]">
          {value.toFixed(1)}
        </span>
        <span className="text-sm text-muted md:text-[15px]">/10</span>
      </span>
      <span className="sr-only">Rated {value.toFixed(1)} out of 10</span>
    </p>
  );
}

export function MovieHero({ movie }: { movie: MovieDetail }) {
  const trailer = pickTrailer(movie.videos);
  const facts = [
    movie.releaseDate && {
      id: "year",
      content: movie.releaseDate.slice(0, 4),
    },
    movie.runtime && { id: "runtime", content: formatRuntime(movie.runtime) },
    movie.certification && {
      id: "certification",
      content: (
        <span className="rounded border border-muted px-1.5 py-0 text-xs md:text-[13px]">
          <span className="sr-only">Age rating: </span>
          {movie.certification}
        </span>
      ),
    },
  ].filter((fact) => !!fact);

  return (
    <section
      aria-labelledby="movie-title"
      className="relative md:min-h-[560px]"
    >
      <div className="fade-in relative h-[211px] overflow-hidden bg-surface md:absolute md:inset-0 md:h-auto md:bg-background">
        {movie.backdropPath && (
          <>
            <SafeImage
              src={movie.backdropPath}
              alt=""
              fill
              preload
              sizes="(min-width: 1440px) 1440px, 100vw"
              className={cn(
                "object-cover",
                // Trailer frames have black bars; zooming hides them.
                movie.backdropPath.includes("img.youtube.com") &&
                  "max-md:scale-130",
              )}
            />
            {/* Darkens the image behind the text so it stays readable. */}
            <div className="absolute inset-0 hidden bg-linear-to-r from-background/90 via-background/85 via-70% to-background/30 md:block" />
            <div className="absolute inset-0 hidden bg-linear-to-t from-background to-transparent to-60% md:block" />
          </>
        )}
      </div>

      <div className="relative mx-auto grid max-w-[1264px] grid-cols-[110px_1fr] content-start gap-x-4 px-5 md:grid-cols-[200px_1fr] md:gap-x-8 md:px-8 md:pt-16 md:pb-14 lg:grid-cols-[260px_1fr] lg:gap-x-12 lg:pt-[114px]">
        <div className="fade-in -mt-18 self-end md:mt-0">
          <div className="relative aspect-[2/3] overflow-hidden rounded-[10px] border border-border bg-surface-hover shadow-[0_12px_24px_rgb(0_0_0/0.45)] md:rounded-xl md:shadow-[0_20px_40px_rgb(0_0_0/0.45)]">
            {movie.posterPath ? (
              <SafeImage
                src={movie.posterPath}
                alt={`Poster for ${movie.title}`}
                fill
                preload
                sizes="(min-width: 1024px) 260px, (min-width: 768px) 200px, 110px"
                className="object-cover"
                fallback={
                  <p className="flex h-full items-center justify-center text-xs text-muted">
                    No poster
                  </p>
                }
              />
            ) : (
              <p className="flex h-full items-center justify-center text-xs text-muted">
                No poster
              </p>
            )}
          </div>
        </div>

        <Rating
          value={movie.voteAverage}
          className="flex self-end pb-1 md:hidden"
        />

        <div className="stagger col-span-2 flex min-w-0 flex-col gap-3 pt-4 md:col-span-1 md:gap-4 md:self-end md:pt-0">
          <h1
            id="movie-title"
            className="text-3xl leading-[1.15] font-extrabold tracking-[-0.01em] wrap-break-word md:text-[40px] md:leading-[1.05] lg:text-[56px]"
          >
            {movie.title}
          </h1>
          {movie.tagline && (
            // Above the title on wide screens, but after it for screen readers.
            <p className="text-[15px] text-muted italic md:order-first md:text-base">
              {movie.tagline}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm md:gap-x-3 md:text-[15px]">
            <Rating value={movie.voteAverage} className="hidden md:flex" />
            {facts.map((fact, index) => (
              <span key={fact.id} className="contents">
                <span
                  aria-hidden="true"
                  className={cn("text-muted", index === 0 && "max-md:hidden")}
                >
                  ·
                </span>
                <span>{fact.content}</span>
              </span>
            ))}
          </div>

          {movie.genres.length > 0 && (
            <ul aria-label="Genres" className="flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <li
                  key={genre}
                  className="rounded-full border border-border bg-surface-hover px-3 py-1 text-[13px] md:px-3.5 md:py-[5px] md:text-sm"
                >
                  {genre}
                </li>
              ))}
            </ul>
          )}

          {movie.overview && (
            <p className="max-w-[720px] text-[15px] leading-6 md:text-[17px] md:leading-[1.6]">
              {movie.overview}
            </p>
          )}

          <div className="flex gap-3 md:pt-2">
            {trailer && (
              <TrailerButton
                video={trailer}
                className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-[10px] bg-brand-600 px-[22px] text-base font-bold text-white transition-colors hover:bg-brand-700 md:flex-none"
              >
                <PlayIcon className="size-4.5" />
                Play trailer
              </TrailerButton>
            )}
            <SaveButton
              movieId={movie.id}
              title={movie.title}
              showLabel
              className="flex h-12 items-center justify-center gap-2 rounded-[10px] border border-border bg-surface-hover/80 px-4 text-base font-bold hover:bg-border"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
