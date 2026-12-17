"use client";

import Link from "next/link";

export default function Error({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="mx-auto flex max-w-[1264px] flex-col items-start gap-4 px-5 py-16 md:px-8">
      <title>Something went wrong · Movie Search Case</title>
      <h1 className="text-2xl font-semibold text-foreground">
        Something went wrong
      </h1>
      <p role="alert" className="text-sm text-muted">
        We couldn&apos;t reach the movie API. It might be slow, down, or
        unreachable right now.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        {/* retry() asks the server again; reset() would only redraw. */}
        <button
          type="button"
          onClick={() => retry()}
          className="h-11 cursor-pointer rounded-md bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700"
        >
          Try again
        </button>
        <Link href="/" className="text-sm text-brand-400 underline">
          Back to movies
        </Link>
      </div>
    </main>
  );
}
