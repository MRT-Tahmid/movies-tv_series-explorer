
import { fetchJSON } from './apiClient'

const TMDB_BASE = 'https://api.themoviedb.org/3'
const TMDB_IMAGE = 'https://image.tmdb.org/t/p/'

const TMDB_API_KEY = (
  import.meta.env.VITE_TMDB_API_KEY || ''
).trim()

// Store genre IDs and names.
const genreNames = new Map()

// Build TMDB API URLs.
function tmdbUrl(path, params = {}) {
  if (!TMDB_API_KEY) {
    const error = new Error('Missing TMDB API key')
    error.code = 'NO_KEY'
    throw error
  }

  const query = new URLSearchParams({
    api_key: TMDB_API_KEY,
    ...params,
  })

  return `${TMDB_BASE}${path}?${query}`
}

// Convert TMDB movie data into our common media format.
function movieToItem(movie) {
  const item = {
    key: `movie-${movie.id}`,
    type: 'movie',
    id: movie.id,
    title: movie.title || 'Untitled movie',

    image: movie.poster_path
      ? `${TMDB_IMAGE}w342${movie.poster_path}`
      : null,

    rating:
      typeof movie.vote_average === 'number' &&
      movie.vote_average > 0
        ? movie.vote_average
        : null,

    genres: (movie.genre_ids || [])
      .map(id => genreNames.get(id))
      .filter(Boolean),

    year: movie.release_date
      ? movie.release_date.slice(0, 4)
      : 'N/A',

    backdrop: movie.backdrop_path
      ? `${TMDB_IMAGE}w1280${movie.backdrop_path}`
      : null,
  }

  return item
}

// Load movie genres.
export async function loadMovieGenres() {
  if (genreNames.size > 0) return

  const data = await fetchJSON(
    tmdbUrl('/genre/movie/list')
  )

  if (!data || !Array.isArray(data.genres)) {
    throw new SyntaxError('Genre list was invalid')
  }

  data.genres.forEach(genre => {
    genreNames.set(genre.id, genre.name)
  })
}

// Fetch and format movie lists.
async function fetchMovieList(path, params = {}) {
  await loadMovieGenres()

  const data = await fetchJSON(
    tmdbUrl(path, params)
  )

  if (!data || !Array.isArray(data.results)) {
    throw new SyntaxError('Movie list was invalid')
  }

  return data.results
    .filter(movie => movie && movie.id)
    .map(movieToItem)
}

// Search movies.
export function searchMovies(query) {
  return fetchMovieList('/search/movie', {
    query,
    include_adult: 'false',
  })
}

// Get trending movies.
export function getTrendingMovies() {
  return fetchMovieList('/trending/movie/week')
}

// Get complete movie details.
export async function getMovieDetails(id) {
  const movie = await fetchJSON(
    tmdbUrl(`/movie/${id}`)
  )

  if (!movie || !movie.id) {
    throw new SyntaxError('Movie response was invalid')
  }

  const genres = Array.isArray(movie.genres)
    ? movie.genres.map(genre => genre.name)
    : []

  const item = {
    key: `movie-${movie.id}`,
    type: 'movie',
    id: movie.id,
    title: movie.title || 'Untitled movie',

    image: movie.poster_path
      ? `${TMDB_IMAGE}w342${movie.poster_path}`
      : null,

    rating:
      typeof movie.vote_average === 'number' &&
      movie.vote_average > 0
        ? movie.vote_average
        : null,

    genres,

    year: movie.release_date
      ? movie.release_date.slice(0, 4)
      : 'N/A',
  }

  return {
    item,

    poster: movie.poster_path
      ? `${TMDB_IMAGE}w500${movie.poster_path}`
      : null,

    summary:
      movie.overview || 'No description available.',

    website: movie.homepage,

    facts: [
      ['Rating', item.rating
        ? item.rating.toFixed(1)
        : 'Not rated'],

      ['Genres', genres.length
        ? genres.join(', ')
        : 'None listed'],

      ['Release date', movie.release_date || 'Unknown'],

      ['Runtime', movie.runtime
        ? `${movie.runtime} min`
        : 'Unknown'],

      ['Status', movie.status || 'Unknown'],
    ],
  }
}
