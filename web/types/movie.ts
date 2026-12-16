/** What the home grid needs. */
export interface Movie {
  id: number;
  title: string;
  overview: string | null;
  posterPath: string | null;
  backdropPath: string | null;
  voteAverage: number;
  releaseDate: string | null;
  genres?: string[];
  videos?: Video[];
}

export interface CastMember {
  name: string;
  character: string;
}

export interface CrewMember {
  name: string;
  job: string;
}

export interface Video {
  /** YouTube video ID. */
  key: string;
  name: string;
  type: string;
  duration: string;
}

/** Everything in data/movies.json, used by the detail page. */
export interface MovieDetail extends Movie {
  tagline: string | null;
  runtime: number | null;
  certification: string | null;
  originalLanguage: string;
  budget: number | null;
  revenue: number | null;
  genres: string[];
  cast: CastMember[];
  crew: CrewMember[];
  videos: Video[];
}
