import { describe, expect, it } from "vitest";

import {
  formatDate,
  formatRuntime,
  groupCrew,
  initials,
  pickTrailer,
} from "./format";

const video = (key: string, type: string) => ({
  key,
  type,
  name: key,
  duration: "1:00",
});

describe("format helpers", () => {
  it.each([
    [128, "2h 8m"],
    [120, "2h"],
    [45, "45m"],
  ])("formats %i minutes as %s", (minutes, text) => {
    expect(formatRuntime(minutes)).toBe(text);
  });

  it("keeps the calendar day of a date", () => {
    expect(formatDate("2024-01-01")).toBe("1 January 2024");
  });

  it("uses the first and last name for initials", () => {
    expect(initials("Samuel L. Jackson")).toBe("SJ");
    expect(initials("Cher")).toBe("C");
  });

  it("groups crew by job, in a fixed order, with plural labels", () => {
    expect(
      groupCrew([
        { name: "C", job: "Music" },
        { name: "A", job: "Writer" },
        { name: "B", job: "Writer" },
        { name: "D", job: "Director" },
      ]),
    ).toEqual([
      { label: "Director", names: ["D"] },
      { label: "Writers", names: ["A", "B"] },
      { label: "Music", names: ["C"] },
    ]);
  });

  it("prefers a trailer, falls back to the first video", () => {
    const teaser = video("a", "Teaser");
    const trailer = video("b", "Trailer");

    expect(pickTrailer([teaser, trailer])).toBe(trailer);
    expect(pickTrailer([teaser])).toBe(teaser);
    expect(pickTrailer([])).toBeUndefined();
  });
});
