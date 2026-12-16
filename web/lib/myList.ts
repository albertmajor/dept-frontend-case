"use client";

import { useSyncExternalStore } from "react";

const KEY = "my-list";
const EMPTY: number[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedIds = EMPTY;

// The same array is returned until the stored text changes, which
// useSyncExternalStore relies on.
function read(): number[] {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cachedIds; // Storage is blocked: the list lasts for this visit.
  }

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const value: unknown = JSON.parse(raw ?? "[]");
      cachedIds = Array.isArray(value)
        ? value.filter((id) => typeof id === "number")
        : EMPTY;
    } catch {
      cachedIds = EMPTY;
    }
  }

  return cachedIds;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keeps other open tabs in step.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function toggleSaved(id: number) {
  const ids = read();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];

  cachedIds = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Kept in memory only.
  }
  listeners.forEach((listener) => listener());
}

/** Saved movie ids. Empty on the server, which can't know them. */
export function useMyList() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
