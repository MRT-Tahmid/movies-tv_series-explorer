
import { useState, useEffect } from 'react'

import { getTrendingMovies } from './services/tmdb'
import { getTopTvShows } from './services/tvmaze'

function App() {
  const [movies, setMovies] = useState([])
  const [shows, setShows] = useState([])

  const [loading, setLoading] = useState(true)
  const [errors, setErrors] = useState([])

  useEffect(() => {
    let cancelled = false

    async function loadData() {
      setLoading(true)

      const results = await Promise.allSettled([
        getTrendingMovies(),
        getTopTvShows(),
      ])

      if (cancelled) return

      if (results[0].status === 'fulfilled') {
        setMovies(results[0].value)
      } else {
        setErrors(prev => [
          ...prev,
          `Movies: ${results[0].reason.message}`,
        ])
      }

      if (results[1].status === 'fulfilled') {
        setShows(results[1].value)
      } else {
        setErrors(prev => [
          ...prev,
          `TV Shows: ${results[1].reason.message}`,
        ])
      }

      setLoading(false)
    }

    loadData()

    return () => {
      cancelled = true
    }
  }, [])

  if (loading) {
    return <h2>Loading movies and TV shows...</h2>
  }

  return (
    <main>
      <h1>Movies & TV Series Explorer</h1>

      <section>
        <h2>Trending Movies</h2>

        {errors.length > 0 && errors.some(e => e.startsWith('Movies:')) && (
          <p>{errors.find(e => e.startsWith('Movies:'))}</p>
        )}

        <p>Total movies: {movies.length}</p>

        {movies.map(movie => (
          <p key={movie.key}>
            {movie.title} — {movie.rating ?? 'Not rated'}
          </p>
        ))}
      </section>

      <section>
        <h2>Popular TV Shows</h2>

        {errors.length > 0 && errors.some(e => e.startsWith('TV Shows:')) && (
          <p>{errors.find(e => e.startsWith('TV Shows:'))}</p>
        )}

        <p>Total TV shows: {shows.length}</p>

        {shows.slice(0, 10).map(show => (
          <p key={show.key}>
            {show.title} — {show.rating ?? 'Not rated'}
          </p>
        ))}
      </section>
    </main>
  )
}

export default App
