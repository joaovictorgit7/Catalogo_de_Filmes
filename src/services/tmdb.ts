import type { MovieDetail, MoviesResponse } from "../types/movie";

// endereços fixos da API do TMDB
const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

// função genérica para fazer as chamadas à API do TMDB, retornando o tipo genérico T
async function request<T>(endpoint: string): Promise<T> { 
  const response = await fetch(`${BASE_URL}${endpoint}`, { 
    headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}` }, 
  });

  if (!response.ok) { 
    throw new Error(`Erro ${response.status} ao acessar a API`);
  }

  return response.json() as Promise<T>;
}

export function getPopularMovies(page = 1) { // função que busca os filmes populares da API
  return request<MoviesResponse>(`/movie/popular?language=pt-BR&page=${page}`);
}

export function getMovieDetails(id: number) { // função que busca os detalhes de um filme
  return request<MovieDetail>(`/movie/${id}?language=pt-BR`);
}

export function searchMovies(query: string, page = 1) { // função que busca filmes com base em uma query
  return request<MoviesResponse>(`/search/movie?language=pt-BR&query=${encodeURIComponent(query)}&page=${page}`);
}

