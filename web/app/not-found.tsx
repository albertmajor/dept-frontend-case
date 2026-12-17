import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Movie not found · Movie Search Case",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-[1264px] flex-col items-start gap-4 px-5 py-16 md:px-8">
      <h1 className="text-3xl font-extrabold">Movie not found</h1>
      <p className="text-muted">
        We couldn&apos;t find that page. The movie may not exist.
      </p>
      <Link
        href="/"
        className="flex min-h-11 items-center rounded-[10px] bg-brand-600 px-5 font-bold text-white hover:bg-brand-700"
      >
        Back to movies
      </Link>
    </main>
  );
}
