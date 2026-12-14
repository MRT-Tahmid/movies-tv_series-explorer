import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import MediaGrid from '../components/MediaGrid'
import DetailsModal from '../components/DetailsModal'

// Home page: big search area, then a row of trending movies and a row of TV shows
function HomePage({ movies, shows, loading, errors, isSaved, toggleWatchlist }) {
  const navigate = useNavigate()
  const [type, setType] = useState('movies')   // also the page address: /movies or /tv
  const [text, setText] = useState('')
  const [inputError, setInputError] = useState('')
  const [showFeatured, setShowFeatured] = useState(false)

  // The first trending movie that has a wide picture is used as the banner
  const featured = movies.find((movie) => movie.backdrop)

  const movieError = errors.find((e) => e.startsWith('Movies:'))
  const showError = errors.find((e) => e.startsWith('TV Shows:'))

  // Go to the Movies or TV Shows page and run the search there
  function handleSubmit(event) {
    event.preventDefault()
    const query = text.trim()

    if (!query) {
      setInputError('Type a title to start searching.')
      return
    }

    navigate(`/${type}?q=${encodeURIComponent(query)}`)
  }

  const heroStyle = featured
    ? {
        backgroundImage: `linear-gradient(rgba(14, 18, 38, 0.6), #0e1226), url("${featured.backdrop}")`,
      }
    : undefined

  return (
    <main>
      <div className="hero" style={heroStyle}>
        <h1>Discover Your Next Favorite Movie or Show.</h1>
        <p className="hero-sub">
          Search movies and television shows, see what is trending, and save
          everything to one watchlist.
        </p>

        <form className="search-box" onSubmit={handleSubmit}>
          <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Search in">
            <option value="movies">Movies</option>
            <option value="tv">TV shows</option>
          </select>
          <input
            type="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search by title, e.g. Batman"
            aria-label="Search by title"
            autoComplete="off"
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        {inputError && <p className="status error" role="alert">{inputError}</p>}

        {featured && (
          <div className="featured">
            <span>Featured movie:</span>
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={() => setShowFeatured(true)}
            >
              {featured.title}
            </button>
          </div>
        )}

        <p className="hero-note">Movie data from TMDB. TV data from TVmaze.</p>
      </div>

      <div className="container">
        <h2>Trending Movies</h2>
        <p className="section-sub">What people are watching this week.</p>
        {loading && <p className="status" role="status">Loading...</p>}
        {movieError && <p className="status error">{movieError}</p>}
        {!loading && !movieError && (
          <MediaGrid
            layout="row"
            items={movies.slice(0, 12)}
            emptyMessage="No trending movies found."
            isSaved={isSaved}
            onToggleWatchlist={toggleWatchlist}
          />
        )}

        <h2 className="row-title">Popular TV Shows</h2>
        <p className="section-sub">Highly rated shows from the TVmaze catalog.</p>
        {loading && <p className="status" role="status">Loading...</p>}
        {showError && <p className="status error">{showError}</p>}
        {!loading && !showError && (
          <MediaGrid
            layout="row"
            items={shows.slice(0, 12)}
            emptyMessage="No popular TV shows found."
            isSaved={isSaved}
            onToggleWatchlist={toggleWatchlist}
          />
        )}
      </div>

      {showFeatured && featured && (
        <DetailsModal
          item={featured}
          isSaved={isSaved(featured.key)}
          onToggleWatchlist={toggleWatchlist}
          onClose={() => setShowFeatured(false)}
        />
      )}
    </main>
  )
}

export default HomePage