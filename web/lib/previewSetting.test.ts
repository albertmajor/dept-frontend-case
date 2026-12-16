import { afterEach, describe, expect, it, vi } from "vitest";

import {
  previewEnabled,
  setPreview,
  TRAILER_PREVIEW_BY_DEFAULT,
} from "./previewSetting";

// Newer Node versions hide jsdom's localStorage, so the test brings its own.
const store = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => store.set(key, value),
});

afterEach(() => store.clear());

describe("trailer preview setting", () => {
  it("uses the default until a choice is made, then remembers it", () => {
    expect(previewEnabled()).toBe(TRAILER_PREVIEW_BY_DEFAULT);

    setPreview(false);
    expect(previewEnabled()).toBe(false);

    setPreview(true);
    expect(previewEnabled()).toBe(true);
  });
});
