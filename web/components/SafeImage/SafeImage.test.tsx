import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SafeImage } from "./SafeImage";

describe("SafeImage", () => {
  it("swaps a failed image for the fallback", () => {
    render(
      <SafeImage
        src="/missing.png"
        alt="Poster"
        width={10}
        height={10}
        fallback={<p>No poster</p>}
      />,
    );

    fireEvent.error(screen.getByRole("img", { name: "Poster" }));

    expect(screen.getByText("No poster")).toBeInTheDocument();
    expect(screen.queryByRole("img")).toBeNull();
  });
});
