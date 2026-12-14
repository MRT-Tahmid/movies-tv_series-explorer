import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { getMovieDetails } from '../services/tmdb'
import { getTvDetails, getEpisodes } from '../services/tvmaze'

// Turn a technical error into a message the user can act on
function describeError(error) {
  if (error.code === 'NO_KEY') return 'Movies need a TMDB API key in .env.local.'
  if (error.status === 404) return 'We could not find this information.'
  if (error.status === 429) return 'The server is busy. Wait a moment and try again.'
  return 'Could not load this. Check your connection and try again.'
}

// Only allow normal web links
function isSafeUrl(url) {
  return /^https?:\/\//i.test(url || '')
}

// Loads data with loading, error and retry. "load" runs again when id changes.
function useLoad(load, id) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({ data: null, error: null })

  useEffect(() => {
    let cancelled = false   // true after the window is closed
    setState({ data: null, error: null })

    load(id)
      .then((data) => !cancelled && setState({ data, error: null }))
      .catch((error) => !cancelled && setState({ data: null, error }))

    return () => {
      cancelled = true
    }
  }, [load, id, attempt])

  return { ...state, retry: () => setAttempt((n) => n + 1) }
}

function ErrorMessage({ error, onRetry }) {
  return (
    <div className="status error" role="alert">
      <p>{describeError(error)}</p>
      <button type="button" className="btn btn-ghost btn-small" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}

// Episode list with a season selector (TV shows only)
function Episodes({ id }) {
  const { data: episodes, error, retry } = useLoad(getEpisodes, id)
  const [chosenSeason, setChosenSeason] = useState(null)

  if (error) return <ErrorMessage error={error} onRetry={retry} />
  if (!episodes) return <p className="status" role="status">Loading episodes...</p>
  if (episodes.length === 0) {
    return <p className="status">No episode information available.</p>
  }

  const seasons = [...new Set(episodes.map((ep) => ep.season))]
  const season = chosenSeason ?? seasons[0]

  return (
    <div className="episodes">
      <div className="episodes-head">
        <h3>Episodes</h3>
        <label>
          Season{' '}
          <select value={season} onChange={(e) => setChosenSeason(Number(e.target.value))}>
            {seasons.map((number) => (
              <option key={number} value={number}>Season {number}</option>
            ))}
          </select>
        </label>
      </div>

      <ul className="episode-list">
        {episodes
          .filter((ep) => ep.season === season)
          .map((ep) => (
            <li key={ep.id}>
              <span>{ep.number ?? 'Special'}. {ep.name || 'Untitled episode'}</span>
              <span className="air">{ep.airdate || 'TBA'}</span>
            </li>
          ))}
      </ul>
    </div>
  )
}

function DetailsModal({ item, isSaved, onToggleWatchlist, onClose }) {
  const closeButton = useRef(null)
  const loadDetails = item.type === 'movie' ? getMovieDetails : getTvDetails
  const { data: details, error, retry } = useLoad(loadDetails, item.id)

  // While open: lock the page behind and remember which button had focus
  useEffect(() => {
    const previous = document.activeElement
    const root = document.getElementById('root')

    document.body.classList.add('modal-open')
    root.inert = true
    closeButton.current.focus()

    return () => {
      document.body.classList.remove('modal-open')
      root.inert = false
      previous?.focus()
    }
  }, [])

  // Close with the Escape key
  useEffect(() => {
    const handleKey = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  // createPortal places the window outside #root, above the whole page
  return createPortal(
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${item.title}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">
        <button
          ref={closeButton}
          type="button"
          className="modal-close"
          aria-label="Close details"
          onClick={onClose}
        >
          &times;
        </button>

        {error && <ErrorMessage error={error} onRetry={retry} />}
        {!error && !details && <p className="status" role="status">Loading details...</p>}

        {details && (
          <>
            <div className="details">
              <div>
                {details.poster ? (
                  <img className="poster" src={details.poster} alt={`Poster for ${details.item.title}`} />
                ) : (
                  <div className="poster poster-missing">No poster</div>
                )}
              </div>

              <div>
                <p className="type-tag">{details.item.type === 'movie' ? 'Movie' : 'TV show'}</p>
                <h2>{details.item.title}</h2>

                <dl className="facts">
                  {details.facts.flatMap(([label, value]) => [
                    <dt key={label}>{label}</dt>,
                    <dd key={`${label}-value`}>{value}</dd>,
                  ])}
                  <dt>Website</dt>
                  <dd>
                    {isSafeUrl(details.website) ? (
                      <a href={details.website} target="_blank" rel="noopener noreferrer">
                        Visit official site
                      </a>
                    ) : (
                      'Not available'
                    )}
                  </dd>
                </dl>

                <p className="summary">{details.summary}</p>

                <button
                  type="button"
                  className={`btn btn-fav btn-small ${isSaved ? 'is-favorite' : ''}`}
                  onClick={() => onToggleWatchlist(details.item)}
                >
                  {isSaved ? '♥ Remove from Watchlist' : '＋ Add to Watchlist'}
                </button>
              </div>
            </div>

            {details.item.type === 'tv' && <Episodes id={details.item.id} />}
          </>
        )}
      </div>
    </div>,
    document.body
  )
}

export default DetailsModal