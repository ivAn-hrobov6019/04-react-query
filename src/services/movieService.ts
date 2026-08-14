import axios from "axios";
import type { Movie } from "../types/movie";

interface MoviesHttpResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

axios.defaults.baseURL = "https://api.themoviedb.org/3";

export const fetchMovies = async (
  query: string,
  page: number,
): Promise<MoviesHttpResponse> => {
  const response = await axios.get<MoviesHttpResponse>("/search/movie", {
    params: {
      query,
      page,
    },
    headers: {
      Authorization: `Bearer ${TMDB_TOKEN}`,
    },
  });

  return response.data;
};
