import { MovieBrowser } from "~/components/MovieBrowser/MovieBrowser";
import { getTrendingMovies } from "~/lib/api";
import { artworkChoice } from "~/lib/artworkSetting";

// Renders per-request rather than being statically generated at build time,
// since this page fetches from the app's own API route, which isn't running
// during `next build`.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const artwork = await artworkChoice();
  const trendingMovies = (await getTrendingMovies()).map(artwork);

  return (
    <main className="mx-auto flex max-w-[1264px] flex-col gap-6 px-4 pt-6 pb-10 md:gap-8 md:px-8 md:pt-8 md:pb-16">
      <MovieBrowser movies={trendingMovies} />
    </main>
  );
}
