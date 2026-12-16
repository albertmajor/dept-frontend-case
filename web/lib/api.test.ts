import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "http://api.test");

const { getMovie, getTrendingMovies } = await import("./api");

const answer = (status: number) =>
  vi.fn().mockResolvedValue(new Response("{}", { status }));

afterEach(() => vi.unstubAllGlobals());

describe("movie API client", () => {
  it("treats 404 as no such movie", async () => {
    vi.stubGlobal("fetch", answer(404));

    await expect(getMovie("1")).resolves.toBeNull();
  });

  it("throws on a server error, so the error page shows", async () => {
    vi.stubGlobal("fetch", answer(500));

    await expect(getMovie("2")).rejects.toThrow("500");
  });

  it("gives every request an 8 second time limit", async () => {
    const fetch = answer(200);
    vi.stubGlobal("fetch", fetch);
    const timeout = vi.spyOn(AbortSignal, "timeout");

    await getTrendingMovies();

    expect(timeout).toHaveBeenCalledWith(8000);
    expect(fetch.mock.calls[0]?.[1].signal).toBe(
      timeout.mock.results[0]?.value,
    );
  });
});
