// @vitest-environment node
import { describe, expect, it } from "vitest";

import { GET as getMovie } from "./[id]/route";
import { GET as getTrending } from "./trending/route";

const request = new Request("http://localhost");
const params = (id: string) => ({ params: Promise.resolve({ id }) });

describe("movie API", () => {
  it("lists all movies", async () => {
    const movies = await getTrending().json();

    expect(movies).toHaveLength(10);
  });

  it("returns a single movie by id", async () => {
    const response = await getMovie(request, params("771"));

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ title: "Home Alone" });
  });

  it.each(["1", "abc", "771abc", ""])("answers 404 for id %j", async (id) => {
    const response = await getMovie(request, params(id));

    expect(response.status).toBe(404);
  });
});
