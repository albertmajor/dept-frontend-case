import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SaveButton } from "./SaveButton";

// Newer Node versions hide jsdom's localStorage, so the test brings its own.
const store = new Map<string, string>();
vi.stubGlobal("localStorage", {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => store.set(key, value),
});

describe("SaveButton", () => {
  it("toggles the movie and remembers it in the browser", () => {
    render(<SaveButton movieId={5} title="Elf" />);
    const button = screen.getByRole("button", { name: "Save Elf to My list" });

    expect(button).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(store.get("my-list")).toBe("[5]");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(store.get("my-list")).toBe("[]");
  });
});
