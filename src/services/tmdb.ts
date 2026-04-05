import { Movie, MovieDetails, Genre } from "@/types/movie";

const API_KEY = "2dca580c2a14b55200e784d157207b4d";
const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE = "https://image.tmdb.org/t/p";

export const getImageUrl = (path: string | null, size = "w500") =>
  path ? `${IMAGE_BASE}/${size}${path}` : "";

export const getBackdropUrl = (path: string | null) =>
  path ? `${IMAGE_BASE}/original${path}` : "";

async function fetchTMDB<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", API_KEY);
  url.searchParams.set("language", "pt-BR");
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB error: ${res.status}`);
  return res.json();
}

export const getTrending = async (): Promise<Movie[]> =>
  (await fetchTMDB<{ results: Movie[] }>("/trending/movie/week")).results;

export const getPopular = async (): Promise<Movie[]> =>
  (await fetchTMDB<{ results: Movie[] }>("/movie/popular")).results;

export const getTopRated = async (): Promise<Movie[]> =>
  (await fetchTMDB<{ results: Movie[] }>("/movie/top_rated")).results;

export const getUpcoming = async (): Promise<Movie[]> =>
  (await fetchTMDB<{ results: Movie[] }>("/movie/upcoming")).results;

export const getNowPlaying = async (): Promise<Movie[]> =>
  (await fetchTMDB<{ results: Movie[] }>("/movie/now_playing")).results;

export const getMovieDetails = async (id: number): Promise<MovieDetails> =>
  fetchTMDB<MovieDetails>(`/movie/${id}`, { append_to_response: "videos,credits" });

export const searchMovies = async (query: string): Promise<Movie[]> =>
  (await fetchTMDB<{ results: Movie[] }>("/search/movie", { query })).results;

export const getGenres = async (): Promise<Genre[]> =>
  (await fetchTMDB<{ genres: Genre[] }>("/genre/movie/list")).genres;

export const getMoviesByGenre = async (genreId: number): Promise<Movie[]> =>
  (await fetchTMDB<{ results: Movie[] }>("/discover/movie", { with_genres: String(genreId), sort_by: "popularity.desc" })).results;
