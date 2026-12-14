import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import MediaGrid from '../components/MediaGrid'

// One page used for both Movies and TV Shows.
// The search text is kept in the address bar, for example: /movies?q=batman
function BrowsePage({
  title,
  subtitle,
  placeholder,
  searchFn,        // searchMovies or searchTvShows
  defaultItems,    // the list shown when there is no search
  defaultLoading,
  defaultError,
  isSaved,
  toggleWatchlist,
}) {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = (searchParams.get('q') || '').trim()

  const [text, setText] = useState(query)         // what is typed in the box
  const [inputError, setInputError] = useState('')
  const [attempt, setAttempt] = useState(0)       // increases on "search again"
  const [result, setResult] = useState({ id: '', items: [], error: '' })

  // Identifies the search we currently want to see
  const requestId = `${query}|${attempt}`

  // Keep the box in step with the address bar (Back button, Clear search)
  useEffect(() => {
    setText(query)
    setInputError('')
  }, [query])

  // Run the search whenever the request changes
  useEffect(() => {
    if (!query) return

    let cancelled = false   // true once a newer search replaces this one

    searchFn(query)
      .then((items) => {
        if (!cancelled) setResult({ id: requestId, items, error: '' })
      })
      .catch((error) => {
        if (!cancelled) {
          setResult({ id: requestId, items: [], error: error.message })
        }
      })

    return () => {
      cancelled = true
    }
  }, [query, requestId, searchFn])

  function handleSubmit(event) {
    event.preventDefault()   // stop the browser from reloading the page
    const value = text.trim()

    if (!value) {
      setInputError('Type a title to start searching.')
      return
    }

    setInputError('')

    if (value === query) {
      setAttempt((n) => n + 1)     // same words: try again
    } else {
      setSearchParams({ q: value })
    }
  }

  // Decide what to show: search results or the default list
  const searching = query !== ''
  const loading = searching ? result.id !== requestId : defaultLoading
  const items = searching ? result.items : defaultItems
  const error = searching ? result.error : defaultError

  return (
    <main className="container">
      <h1>{searching ? `Results for "${query}"` : title}</h1>
      <p className="section-sub">{subtitle}</p>

      <form className="search-box" onSubmit={handleSubmit}>
        <input
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          autoComplete="off"
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {inputError && <p className="status error">{inputError}</p>}

      <div className="toolbar">
        <p className="result-count">
          {!loading && !error && `${items.length} titles`}
        </p>

        {searching && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setSearchParams({})}
          >
            Clear search
          </button>
        )}
      </div>

      {loading && <p className="status" role="status">Loading...</p>}

      {!loading && error && (
        <p className="status error" role="alert">{error}</p>
      )}

      {!loading && !error && (
        <MediaGrid
          items={items}
          emptyMessage={
            searching
              ? `No titles found for "${query}". Try a different search.`
              : 'Nothing to show right now.'
          }
          isSaved={isSaved}
          onToggleWatchlist={toggleWatchlist}
        />
      )}
    </main>
  )
}

export default BrowsePage