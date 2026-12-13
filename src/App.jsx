
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import MediaGrid from './components/MediaGrid'

import { getTrendingMovies } from './services/tmdb'
import { getTopTvShows } from './services/tvmaze'



function HomePage({ movies, shows, loading, errors }) {
  if (loading) {
    return <main><h2>Loading movies and TV shows...</h2></main>
  }

  return (
    <main>
      <h1>Movies & TV Series Explorer</h1>

      <section>
        <h2>Trending Movies</h2>

        {errors.find(e => e.startsWith('Movies:')) && (
          <p>{errors.find(e => e.startsWith('Movies:'))}</p>
        )}

        <p>Total movies: {movies.length}</p>

        <MediaGrid
          items={movies}
          emptyMessage="No trending movies found."
        />
      </section>

      <section>
        <h2>Popular TV Shows</h2>

        {errors.find(e => e.startsWith('TV Shows:')) && (
          <p>{errors.find(e => e.startsWith('TV Shows:'))}</p>
        )}

        <p>Total TV shows: {shows.length}</p>

        <MediaGrid
          items={shows.slice(0, 10)}
          emptyMessage="No popular TV shows found."
        />
      </section>
    </main>
  )
}


function MoviesPage({ movies, loading }) {
  if (loading) {
    return <main><h2>Loading movies...</h2></main>
  }

  return (
    <main>
      <h1>Movies</h1>
      <p>Total movies: {movies.length}</p>

      <MediaGrid
        items={movies}
        emptyMessage="No movies found."
      />
    </main>
  )
}


function TvShowsPage({ shows, loading }) {
  if (loading) {
    return <main><h2>Loading TV shows...</h2></main>
  }

  return (
    <main>
      <h1>TV Shows</h1>
      <p>Total TV shows: {shows.length}</p>

      <MediaGrid
        items={shows}
        emptyMessage="No TV shows found."
      />
    </main>
  )
}


function WatchlistPage() {
  return (
    <main>
      <h1>My Watchlist</h1>
      <p>Your saved movies and TV shows will appear here.</p>
    </main>
  )
}

function AboutPage() {
  return (
    <main>
      <h1>About</h1>
      <p>Welcome to Movies & TV Series Explorer.</p>
    </main>
  )
}

function App() {
  const [movies, setMovies] = useState([])
  const [shows, setShows] = useState([])
  const [loading, setLoading] = useState(true)
  const [errors, setErrors] = useState([])

  useEffect(() => {
    let cancelled = false

    async function loadData() {
      const results = await Promise.allSettled([
        getTrendingMovies(),
        getTopTvShows(),
      ])

      if (cancelled) return

      const newErrors = []

      if (results[0].status === 'fulfilled') {
        setMovies(results[0].value)
      } else {
        newErrors.push(`Movies: ${results[0].reason.message}`)
      }

      if (results[1].status === 'fulfilled') {
        setShows(results[1].value)
      } else {
        newErrors.push(`TV Shows: ${results[1].reason.message}`)
      }

      setErrors(newErrors)
      setLoading(false)
    }

    loadData()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <Navbar watchlistCount={0} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              movies={movies}
              shows={shows}
              loading={loading}
              errors={errors}
            />
          }
        />

        <Route
          path="/movies"
          element={<MoviesPage movies={movies} loading={loading} />}
        />

        <Route
          path="/tv"
          element={<TvShowsPage shows={shows} loading={loading} />}
        />

        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="/about" element={<AboutPage />} />

        <Route
          path="*"
          element={<main><h2>404 - Page not found</h2></main>}
        />
      </Routes>
    </>
  )
}

export default App

