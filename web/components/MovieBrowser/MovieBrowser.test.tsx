import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { movies } from "~/lib/movies";

import { MovieBrowser } from "./MovieBrowser";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

describe("MovieBrowser", () => {
  it("filters and announces the results while typing", () => {
    render(<MovieBrowser movies={movies} />);
    const field = screen.getByRole("searchbox", { name: "Search for a movie" });

    fireEvent.change(field, { target: { value: "par" } });

    expect(screen.getByRole("status")).toHaveTextContent("2 movies found");
    expect(screen.getByRole("link", { name: "Jurassic Park" })).toBeVisible();
    expect(screen.queryByRole("link", { name: "Elf" })).toBeNull();
    expect(window.location.search).toBe("?q=par");

    fireEvent.change(field, { target: { value: "zzz" } });
    expect(screen.getByText(/No movies match/)).toBeInTheDocument();
  });

  it("moves focus on when a movie is removed from My list", () => {
    render(<MovieBrowser movies={movies} />);
    const heart = (title: string) =>
      screen.getAllByRole("button", { name: `Save ${title} to My list` });

    fireEvent.click(heart("Elf")[0]!);
    const inMyList = heart("Elf")[0]!;
    expect(screen.getByRole("heading", { name: "My list" })).toBeVisible();

    inMyList.focus();
    fireEvent.click(inMyList);

    expect(
      screen.getByRole("heading", { name: "Trending this week" }),
    ).toHaveFocus();
    expect(screen.getByText("Removed from My list")).toBeInTheDocument();
  });
});
