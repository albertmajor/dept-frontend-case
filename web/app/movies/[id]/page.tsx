import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MovieView } from "~/components/MovieHero/MovieView";
import { SiteHeader } from "~/components/SiteHeader";
import { getMovie, getTrendingMovies } from "~/lib/api";
import { artworkChoice } from "~/lib/artworkSetting";
import { similarMovies } from "~/lib/similar";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const movie = await getMovie((await params).id);

  return { title: movie ? `${movie.title} · Movie Search Case` : "Not found" };
}

export default async function MoviePage({ params }: Props) {
  const { id } = await params;
  // Both at once, so a slow source is only waited for once. The page still
  // works without the related movies.
  const [movie, all, artwork] = await Promise.all([
    getMovie(id),
    getTrendingMovies().catch(() => []),
    artworkChoice(),
  ]);

  if (!movie) notFound();

  const similar = similarMovies(movie, all).map(artwork);

  return (
    <div className="mx-auto max-w-[1440px]">
      <SiteHeader />
      <main>
        <MovieView movie={artwork(movie)} similar={similar} />
      </main>
    </div>
  );
}
