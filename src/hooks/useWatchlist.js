import { useState } from 'react'

const WATCHLIST_KEY = 'moviesTvWatchlist'
const OLD_FAVORITES_KEY = 'tvShowExplorerFavorites'

function makeItem(type, id, title, image, rating, genres, year) {
  return {
    key: `${type}-${id}`,
    type,
    id,
    title,
    image: typeof image === 'string' && image ? image : null,
    rating: typeof rating === 'number' && rating > 0 ? rating : null,
    genres: Array.isArray(genres) ? genres : [],
    year: year ? String(year) : 'N/A',
  }
}

function cleanSavedItem(raw) {
  if (!raw || !Number.isInteger(raw.id)) return null

  const type = raw.type === 'movie' ? 'movie' : 'tv'
  const title = raw.title || raw.name

  if (typeof title !== 'string' || !title) return null

  return makeItem(
    type,
    raw.id,
    title,
    raw.image,
    raw.rating,
    raw.genres,
    raw.year
  )
}

function loadWatchlist() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(WATCHLIST_KEY) ??
      localStorage.getItem(OLD_FAVORITES_KEY)
    )

    return Array.isArray(saved)
      ? saved
          .map(cleanSavedItem)
          .filter(Boolean)
          .filter(
            (item, index, list) =>
              list.findIndex(other => other.key === item.key) === index
          )
      : []
  } catch (error) {
    return []
  }
}

function saveWatchlist(items) {
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(items))
    return true
  } catch (error) {
    console.error('Could not save the watchlist:', error)
    return false
  }
}

function useWatchlist() {
  const [watchlist, setWatchlist] = useState(loadWatchlist)
  // Counts failed saves, so the warning can be shown every time
  const [saveFailures, setSaveFailures] = useState(0)

  function isSaved(key) {
    return watchlist.some(item => item.key === key)
  }

  function toggleWatchlist(item) {
    const existing = watchlist.find(saved => saved.key === item.key)

    const updatedWatchlist = existing
      ? watchlist.filter(saved => saved.key !== item.key)
      : [
          ...watchlist,
          makeItem(
            item.type,
            item.id,
            item.title,
            item.image,
            item.rating,
            item.genres,
            item.year
          ),
        ]

    setWatchlist(updatedWatchlist)
    if (!saveWatchlist(updatedWatchlist)) {
      setSaveFailures(count => count + 1)
    }
  }

  return {
    watchlist,
    watchlistCount: watchlist.length,
    isSaved,
    toggleWatchlist,
    saveFailures,
  }
}

export default useWatchlist