import { type NextRequest, NextResponse } from "next/server";

import { findMovie } from "~/lib/movies";

// The movie page streams a loading skeleton, and a response that has started
// streaming is already "200". So unknown ids are turned away here, before that.
export function proxy(request: NextRequest) {
  const id = request.nextUrl.pathname.split("/")[2] ?? "";

  if (findMovie(id)) return NextResponse.next();

  // No route has this path, so this renders app/not-found.tsx.
  return NextResponse.rewrite(new URL("/movie-not-found", request.url), {
    status: 404,
  });
}

export const config = { matcher: "/movies/:id" };
