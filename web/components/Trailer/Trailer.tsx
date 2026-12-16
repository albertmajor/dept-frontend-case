"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

import { CloseIcon } from "~/components/Icons";
import type { Video } from "~/types/movie";

type Open = (video: Video, opener: HTMLElement) => void;

const TrailerContext = createContext<Open | null>(null);

/**
 * Holds the one pop-up of a movie page. Only this and <TrailerButton> run in
 * the browser; everything passed as children stays server-rendered.
 */
export function TrailerProvider({
  movieTitle,
  children,
}: {
  movieTitle: string;
  children: React.ReactNode;
}) {
  const [video, setVideo] = useState<Video | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement>(null);
  // A drag that starts inside and ends outside must not count as a click out.
  const pressedOutside = useRef(false);

  const open: Open = (next, from) => {
    opener.current = from;
    setVideo(next);
  };

  // showModal() makes the rest of the page inert and closes on Esc.
  useEffect(() => {
    if (!video) return;
    dialog.current?.showModal();
    // Otherwise the browser picks the first link or button in the pop-up.
    closeButton.current?.focus();
  }, [video]);

  return (
    <TrailerContext value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="trailer-title"
        onClose={() => {
          setVideo(null);
          // Safari doesn't focus a button on click, so the browser can't be
          // relied on to know where focus came from.
          opener.current?.focus();
        }}
        onPointerDown={(event) => {
          pressedOutside.current = event.target === event.currentTarget;
        }}
        // A click on the backdrop has the dialog itself as its target.
        onClick={(event) => {
          if (pressedOutside.current && event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        className="trailer-dialog mx-auto mt-[max(1rem,min(180px,23dvh))] mb-auto w-[calc(100%-24px)] overflow-y-auto rounded-[14px] border border-border bg-surface text-foreground shadow-[0_24px_60px_rgb(0_0_0/0.6)] backdrop:bg-[#050609]/95 md:mt-[max(1rem,min(140px,16dvh))] md:w-[min(960px,calc(100%-64px),calc((100dvh-140px)*16/9))] md:rounded-2xl md:shadow-[0_30px_80px_rgb(0_0_0/0.6)]"
      >
        {video && (
          <>
            <div className="flex items-center justify-between gap-3 py-3 pr-3 pl-4 md:py-4 md:pr-4 md:pl-6">
              <div className="flex min-w-0 flex-col gap-0.5">
                <h2
                  id="trailer-title"
                  className="text-[17px] font-bold md:text-xl"
                >
                  {video.name}
                </h2>
                <p className="text-[13px] text-muted md:text-sm">
                  {movieTitle} · {video.type} ·{" "}
                  {/* A way out if the player is blocked or fails. */}
                  <a
                    href={`https://www.youtube.com/watch?v=${encodeURIComponent(video.key)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-foreground"
                  >
                    Watch on YouTube
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              </div>
              <button
                type="button"
                ref={closeButton}
                aria-label="Close video"
                onClick={() => dialog.current?.close()}
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-hover hover:bg-border"
              >
                <CloseIcon className="size-5" />
              </button>
            </div>
            {/* Removed from the page on close, which stops playback. */}
            <iframe
              src={`https://www.youtube.com/embed/${encodeURIComponent(video.key)}?autoplay=1`}
              title={`${video.name} (${movieTitle})`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="block aspect-video w-full bg-black"
            />
          </>
        )}
      </dialog>
    </TrailerContext>
  );
}

export function TrailerButton({
  video,
  ...props
}: { video: Video } & Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onClick" | "type"
>) {
  const open = useContext(TrailerContext);

  return (
    <button
      type="button"
      onClick={(event) => open?.(video, event.currentTarget)}
      {...props}
    />
  );
}
