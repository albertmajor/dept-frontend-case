import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";

import type { MovieDetail } from "~/types/movie";

import { MovieView } from "./MovieView";

const movie: MovieDetail = {
  id: 1,
  title: "Full Movie",
  tagline: "A tagline.",
  overview: "An overview.",
  posterPath: null,
  backdropPath: null,
  voteAverage: 7,
  releaseDate: "2024-03-14",
  runtime: 90,
  certification: "PG",
  originalLanguage: "English",
  budget: 1000,
  revenue: 2000,
  genres: ["Drama"],
  cast: [{ name: "Ada Actor", character: "Hero" }],
  crew: [{ name: "Dee Rector", job: "Director" }],
  videos: [
    { key: "abc", name: "Official Trailer", type: "Trailer", duration: "2:00" },
  ],
};

// jsdom has <dialog> but not its methods. Real Esc and focus behaviour is the
// browser's own, so it was checked in a browser rather than here.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
});

describe("MovieView", () => {
  it("opens the trailer and removes the player on close", () => {
    const { container } = render(<MovieView movie={movie} />);

    fireEvent.click(screen.getByRole("button", { name: "Play trailer" }));
    expect(container.querySelector("iframe")).toHaveAttribute(
      "src",
      "https://www.youtube.com/embed/abc?autoplay=1",
    );

    expect(screen.getByRole("button", { name: "Close video" })).toHaveFocus();

    fireEvent.click(screen.getByRole("button", { name: "Close video" }));
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("leaves out whatever is missing", () => {
    render(
      <MovieView
        movie={{
          ...movie,
          tagline: null,
          runtime: null,
          certification: null,
          budget: null,
          revenue: 0,
          genres: [],
          cast: [],
          crew: [],
          videos: [],
        }}
      />,
    );

    expect(screen.queryByRole("button", { name: /play/i })).toBeNull();
    for (const text of ["Videos", "Cast", "Crew", "Budget", "Box office"]) {
      expect(screen.queryByText(text)).toBeNull();
    }
    expect(screen.queryByRole("list", { name: "Genres" })).toBeNull();
    expect(screen.getByText("Details")).toBeInTheDocument();
  });

  it("returns focus to the opener and ignores a drag out of the pop-up", () => {
    render(<MovieView movie={movie} />);
    const play = screen.getByRole("button", { name: "Play trailer" });

    // Like Safari: the click does not focus the button first.
    fireEvent.click(play);
    const dialog = screen.getByRole("dialog");

    // Pressed on the title, released on the backdrop.
    fireEvent.pointerDown(
      screen.getByRole("heading", { level: 2, name: /Official/ }),
    );
    fireEvent.click(dialog);
    expect(dialog).toHaveAttribute("open");

    fireEvent.pointerDown(dialog);
    fireEvent.click(dialog);
    expect(play).toHaveFocus();
  });
});
