import Link from "next/link";
import { tv } from "tailwind-variants";

import { SaveButton } from "~/components/MyList/SaveButton";
import { SafeImage } from "~/components/SafeImage/SafeImage";
import { TrailerPreview } from "~/components/TrailerPreview/TrailerPreview";
import { pickTrailer } from "~/lib/format";
import type { Movie } from "~/types/movie";

const card = tv({
  slots: {
    base: "movie-card group relative overflow-hidden rounded-lg border border-border bg-surface hover:bg-surface-hover has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-400",
    posterWrapper: "relative aspect-[2/3] w-full bg-surface",
    body: "flex flex-col gap-1 p-3",
    title: "truncate text-sm leading-[17px] font-medium text-foreground",
    // Stretches the title link over the whole card, so the link's accessible
    // name stays just the title.
    link: "outline-none after:absolute after:inset-0",
    meta: "flex items-center gap-2 text-xs leading-[15px] text-muted",
  },
});

const { base, posterWrapper, body, title, link, meta } = card();

export interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : null;

  const trailer = pickTrailer(movie.videos ?? []);

  return (
    <article className={base()}>
      <div className={posterWrapper()}>
        {movie.posterPath ? (
          <SafeImage
            src={movie.posterPath}
            alt=""
            fill
            sizes="(min-width: 1024px) 200px, 45vw"
            className="object-cover"
            fallback={
              <div className="flex h-full items-center justify-center text-xs text-muted">
                No poster
              </div>
            }
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-muted">
            No poster
          </div>
        )}
        {trailer && <TrailerPreview videoKey={trailer.key} />}
      </div>
      {/* Above the card-wide link. With a mouse it shows on hover or focus. */}
      <SaveButton
        movieId={movie.id}
        title={movie.title}
        className="absolute top-2 right-2 z-10 flex size-9 items-center justify-center rounded-full border border-border bg-surface-hover transition-opacity hover:bg-border [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-has-focus-visible:opacity-100 [@media(hover:hover)]:aria-pressed:opacity-100"
      />
      <div className={body()}>
        <h3 className={title()}>
          <Link href={`/movies/${movie.id}`} className={link()}>
            {movie.title}
          </Link>
        </h3>
        <div className={meta()}>
          {year && <span>{year}</span>}
          <span aria-hidden="true">★ {movie.voteAverage.toFixed(1)}</span>
          <span className="sr-only">
            Rated {movie.voteAverage.toFixed(1)} out of 10
          </span>
        </div>
      </div>
    </article>
  );
}
