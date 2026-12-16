"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";

import { SearchBar } from "~/components/SearchBar";
import { TrendingGrid } from "~/components/TrendingGrid";
import { cn } from "~/lib/cn";
import { useMyList } from "~/lib/myList";
import { searchMovies } from "~/lib/search";
import type { Movie } from "~/types/movie";

export function MovieBrowser({ movies }: { movies: Movie[] }) {
  const urlQuery = useSearchParams().get("q") ?? "";
  const [value, setValue] = useState(urlQuery);
  const [seenUrlQuery, setSeenUrlQuery] = useState(urlQuery);

  // Back, or the title link, changes the address: bring the field in line.
  if (urlQuery !== seenUrlQuery) {
    setSeenUrlQuery(urlQuery);
    setValue(urlQuery);
  }

  const trendingTitle = useRef<HTMLHeadingElement>(null);
  const [removed, setRemoved] = useState("");

  // Unsaving in My list removes the card that has focus, so move it on first.
  function keepFocus(event: React.MouseEvent<HTMLElement>) {
    const hearts = [
      ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
        "button[aria-pressed]",
      ),
    ];
    const index = hearts.findIndex((heart) =>
      heart.contains(event.target as Node),
    );
    if (index === -1) return;

    const next = hearts[index + 1] ?? hearts[index - 1];
    if (next) next.focus();
    else trendingTitle.current?.focus();
    setRemoved("Removed from My list");
  }

  function search(next: string) {
    setValue(next);
    // Keeps results shareable without reloading or filling up Back history.
    window.history.replaceState(
      null,
      "",
      next ? `/?q=${encodeURIComponent(next)}` : "/",
    );
  }

  const query = value.trim();
  const results = searchMovies(movies, query);
  const savedIds = useMyList();
  // The row keeps showing its last movie while it closes.
  const [shownIds, setShownIds] = useState(savedIds);
  if (savedIds.length > 0 && savedIds !== shownIds) setShownIds(savedIds);
  const showList = !query && savedIds.length > 0;
  // In the order they were saved; ids that no longer exist are skipped.
  const saved = shownIds.flatMap(
    (id) => movies.find((movie) => movie.id === id) ?? [],
  );

  return (
    <>
      <header className="fade-in flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-[22px] font-bold text-foreground md:text-2xl">
          <Link href="/">Movie Search Case</Link>
        </h1>
        <SearchBar value={value} onChange={search} />
      </header>

      {/* Always in the page so it can open and close smoothly. When closed it
          is inert, and pulls the next section up over the spare gap. */}
      <div
        inert={!showList}
        onClick={keepFocus}
        className={cn(
          "my-list grid duration-300 ease-out motion-safe:transition-[grid-template-rows,margin,opacity]",
          showList
            ? "grid-rows-[1fr]"
            : "-mb-6 grid-rows-[0fr] opacity-0 md:-mb-8",
        )}
      >
        {/* The margin lets a hovered card grow past the edge. */}
        <div className="min-h-0 overflow-clip [overflow-clip-margin:2rem]">
          {saved.length > 0 && (
            <section aria-labelledby="my-list" className="flex flex-col gap-4">
              <h2
                id="my-list"
                className="text-lg font-semibold text-foreground md:text-xl"
              >
                My list
              </h2>
              <TrendingGrid movies={saved} />
            </section>
          )}
        </div>
      </div>

      <section className="flex flex-col gap-4">
        <h2
          ref={trendingTitle}
          tabIndex={-1}
          className="fade-in text-lg font-semibold wrap-anywhere text-foreground md:text-xl"
        >
          {query ? `Results for “${query}”` : "Trending this week"}
        </h2>
        <p aria-live="polite" className="sr-only">
          {removed}
        </p>
        {/* Tells screen reader users what changed as they type. */}
        <p role="status" className="sr-only">
          {query &&
            `${results.length} ${results.length === 1 ? "movie" : "movies"} found`}
        </p>
        {query && results.length === 0 ? (
          <p className="text-sm text-muted">
            No movies match your search.{" "}
            <Link href="/" className="text-brand-400 underline">
              Show all movies
            </Link>
          </p>
        ) : (
          <TrendingGrid movies={results} />
        )}
      </section>
    </>
  );
}
