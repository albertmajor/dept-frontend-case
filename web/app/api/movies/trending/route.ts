import { movies } from "~/lib/movies";

export function GET() {
  return Response.json(movies);
}
