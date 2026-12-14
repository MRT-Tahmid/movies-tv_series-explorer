import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import MediaGrid from './components/MediaGrid'
import Toast from './components/Toast'
import Footer from './components/Footer'

import HomePage from './pages/HomePage'
import BrowsePage from './pages/BrowsePage'
import AboutPage from './pages/AboutPage'

import { getTrendingMovies, searchMovies } from './services/tmdb'
import { getTopTvShows, searchTvShows } from './services/tvmaze'

import useWatchlist from './hooks/useWatchlist'

function WatchlistPage({ watchlist, isSaved, toggleWatchlist }) {
  // Which type to show: 'all', 'movie' or 'tv'
  const [filter, setFilter] = useState('all')

  // Build the visible list from the full watchlist (the saved data is not changed)
  const visibleItems = watchlist.filter(
    (item) => filter === 'all' || item.type === filter
  )

  // Different message for "nothing saved" and "nothing of this type"
  const emptyMessage =
    watchlist.length === 0
      ? 'Your watchlist is empty. Add movies and TV shows and they will appear here.'
      : 'Nothing saved in this category yet.'

  return (
    <main className="container">
      <h1>My Watchlist</h1>
      <p>Saved in this browser, so it is still here after a refresh.</p>

      <div className="toolbar">
        <div className="controls">
          <label>
            Show{' '}
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">Movies and TV shows</option>
              <option value="movie">Movies only</option>
              <option value="tv">TV shows only</option>
            </select>
          </label>
        </div>
      </div>

      <MediaGrid
        items={visibleItems}
        emptyMessage={emptyMessage}
        isSaved={isSaved}
        onToggleWatchlist={toggleWatchlist}
      />
    </main>
  )
}

function App() {
  // Watchlist state and actions come from our custom hook.
  const {
    watchlist,
    watchlistCount,
    isSaved,
    toggleWatchlist,
    saveFailures,
  } = useWatchlist()

  const [movies, setMovies] = useState([])
  const [shows, setShows] = useState([])
  const [loading, setLoading] = useState(true)
  const [errors, setErrors] = useState([])

  // Load movies and TV shows once, when the app first opens
  useEffect(() => {
    let cancelled = false

    async function loadData() {
      // allSettled: if one request fails, we still show the other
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
      <Navbar watchlistCount={watchlistCount} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              movies={movies}
              shows={shows}
              loading={loading}
              errors={errors}
              isSaved={isSaved}
              toggleWatchlist={toggleWatchlist}
            />
          }
        />

        <Route
          path="/movies"
          element={
            <BrowsePage
              key="movies"
              title="Movies"
              subtitle="Search by title or browse what is trending."
              placeholder="Search movies, e.g. Inception"
              searchFn={searchMovies}
              defaultItems={movies}
              defaultLoading={loading}
              defaultError={errors.find((e) => e.startsWith('Movies:'))}
              isSaved={isSaved}
              toggleWatchlist={toggleWatchlist}
            />
          }
        />

        <Route
          path="/tv"
          element={
            <BrowsePage
              key="tv"
              title="TV Shows"
              subtitle="Search by title or browse the top-rated shows."
              placeholder="Search TV shows, e.g. Breaking Bad"
              searchFn={searchTvShows}
              defaultItems={shows}
              defaultLoading={loading}
              defaultError={errors.find((e) => e.startsWith('TV Shows:'))}
              isSaved={isSaved}
              toggleWatchlist={toggleWatchlist}
            />
          }
        />

        <Route
          path="/watchlist"
          element={
            <WatchlistPage
              watchlist={watchlist}
              isSaved={isSaved}
              toggleWatchlist={toggleWatchlist}
            />
          }
        />

        <Route path="/about" element={<AboutPage />} />

        <Route
          path="*"
          element={<main><h2>404 - Page not found</h2></main>}
        />
      </Routes>

      <Footer />

      <Toast
        showId={saveFailures}
        message="Your browser blocked saving. This change will be lost when you close the page."
      />
    </>
  )
}

export default App