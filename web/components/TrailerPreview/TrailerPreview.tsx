"use client";

import { useEffect, useRef, useState } from "react";

import { previewEnabled } from "~/lib/previewSetting";

// Just long enough that sweeping the pointer across the grid loads nothing.
const HOVER_DELAY_MS = 250;
const PLAYER_WIDTH = 640;
const YOUTUBE = "https://www.youtube-nocookie.com";

/**
 * Plays a muted trailer over the poster while the pointer rests on the card.
 * Mouse only, and never for people who asked for less motion. It is decoration:
 * the movie page has the real, controllable player.
 */
export function TrailerPreview({ videoKey }: { videoKey: string }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const player = useRef<HTMLIFrameElement>(null);
  // The player's scale while the preview is on, otherwise null.
  const [scale, setScale] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const card = anchor.current?.closest(".movie-card");
    if (!card || !window.matchMedia) return;

    const allowed = window.matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    let timer: number | undefined;

    const enter = () => {
      if (!allowed.matches || !previewEnabled()) return;
      timer = window.setTimeout(() => {
        const poster = anchor.current;
        // Taller than the poster, which crops away YouTube's title and captions.
        if (poster) {
          setScale((poster.clientHeight * 1.7) / ((PLAYER_WIDTH * 9) / 16));
        }
      }, HOVER_DELAY_MS);
    };
    const leave = () => {
      window.clearTimeout(timer);
      setScale(null);
      setVisible(false);
    };
    // The player reports state 1 once frames are actually on screen.
    const message = (event: MessageEvent) => {
      if (event.source !== player.current?.contentWindow) return;
      if (event.origin !== YOUTUBE || typeof event.data !== "string") return;
      try {
        if (JSON.parse(event.data)?.info?.playerState === 1) setVisible(true);
      } catch {
        // Not a message we understand.
      }
    };

    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    window.addEventListener("message", message);
    return () => {
      window.clearTimeout(timer);
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
      window.removeEventListener("message", message);
    };
  }, []);

  const key = encodeURIComponent(videoKey);

  return (
    <span
      ref={anchor}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {scale !== null && (
        <iframe
          ref={player}
          src={`${YOUTUBE}/embed/${key}?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&start=8&enablejsapi=1`}
          title=""
          tabIndex={-1}
          allow="autoplay; encrypted-media"
          // Asks the player to start sending its state.
          onLoad={() =>
            player.current?.contentWindow?.postMessage(
              JSON.stringify({ event: "listening" }),
              YOUTUBE,
            )
          }
          // Full-size, then scaled down: a tiny player draws big touch buttons.
          style={{
            width: PLAYER_WIDTH,
            height: (PLAYER_WIDTH * 9) / 16,
            scale: String(scale),
          }}
          className={`absolute top-1/2 left-1/2 max-w-none -translate-1/2 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </span>
  );
}
