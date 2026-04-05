export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
  original_language: string;
  adult: boolean;
}

export interface MovieDetails extends Movie {
  runtime: number;
  genres: Genre[];
  tagline: string;
  budget: number;
  revenue: number;
  status: string;
  videos?: { results: Video[] };
  credits?: { cast: CastMember[] };
}

export interface Genre { id: number; name: string; }
export interface Video { id: string; key: string; name: string; site: string; type: string; }
export interface CastMember { id: number; name: string; character: string; profile_path: string | null; }
