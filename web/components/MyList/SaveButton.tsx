"use client";

import { HeartIcon } from "~/components/Icons";
import { cn } from "~/lib/cn";
import { toggleSaved, useMyList } from "~/lib/myList";

export function SaveButton({
  movieId,
  title,
  showLabel,
  className,
}: {
  movieId: number;
  title: string;
  showLabel?: boolean;
  className?: string;
}) {
  const saved = useMyList().includes(movieId);

  return (
    <button
      type="button"
      // The name stays the same; aria-pressed says whether it is saved.
      aria-label={showLabel ? undefined : `Save ${title} to My list`}
      aria-pressed={saved}
      onClick={() => toggleSaved(movieId)}
      className={cn("cursor-pointer", className)}
    >
      <HeartIcon
        className={cn("size-5", saved && "fill-current text-brand-400")}
      />
      {showLabel && <span>My list</span>}
    </button>
  );
}
