"use client";

import { useEffect } from "react";

import { ARTWORK_COOKIE } from "~/lib/artwork";
import { setPreview } from "~/lib/previewSetting";

declare global {
  interface Window {
    realArtwork?: (on: boolean) => void;
    trailerPreview?: (on: boolean) => void;
  }
}

/**
 * Demo switches for the browser console:
 * realArtwork(true / false) and trailerPreview(true / false).
 */
export function ConsoleSwitches() {
  useEffect(() => {
    window.realArtwork = (on) => {
      const value = on ? "real" : "placeholder";
      document.cookie = `${ARTWORK_COOKIE}=${value}; path=/; max-age=31536000; samesite=lax`;
      window.location.reload();
    };
    // Read on each hover, so no reload is needed.
    window.trailerPreview = setPreview;
  }, []);

  return null;
}
