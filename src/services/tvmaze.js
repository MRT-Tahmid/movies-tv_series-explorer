
import { fetchJSON } from './apiClient'

const TVMAZE_BASE = 'https://api.tvmaze.com'

// Convert HTTP image URLs into HTTPS.
function toHttps(url) {
  return url
    ? url.replace(/^http:\/\//i, 'https://')
    : null
}

// Convert TVmaze data into our common media format.
function tvToItem(show) {
  return {
    key: `tv-${show.id}`,
    type: 'tv',
    id: show.id,

    title: show.name || 'Untitled show',

    image: show.image
      ? toHttps(show.image.medium)
      : null,

    rating:
      typeof show.rating?.average === 'number' &&
      show.rating.average > 0
        ? show.rating.average
        : null,

    genres: Array.isArray(show.genres)
      ? show.genres
      : [],

    year: show.premiered
      ? show.premiered.slice(0, 4)
      : 'N/A',
  }
}

// Remove HTML from TVmaze summaries.
function stripHtml(html) {
  if (!html) return 'No description available.'

  return new DOMParser()
    .parseFromString(html, 'text/html')
    .body.textContent
}

// Search TV shows.
export async function searchTvShows(query) {
  const data = await fetchJSON(
    `${TVMAZE_BASE}/search/shows?q=${encodeURIComponent(query)}`
  )

  if (!Array.isArray(data)) {
    throw new SyntaxError('Search response was not a list')
  }

  return data
    .filter(entry => entry?.show?.id)
    .map(entry => tvToItem(entry.show))
}

// Get top-rated TV shows.
export async function getTopTvShows() {
  const shows = await fetchJSON(
    `${TVMAZE_BASE}/shows?page=0`
  )

  if (!Array.isArray(shows)) {
    throw new SyntaxError('Show list was invalid')
  }

  return shows
    .filter(show => show.rating?.average)
    .sort(
      (a, b) =>
        b.rating.average - a.rating.average
    )
    .slice(0, 24)
    .map(tvToItem)
}

// Get complete TV show details.
export async function getTvDetails(id) {
  const show = await fetchJSON(
    `${TVMAZE_BASE}/shows/${id}`
  )

  if (!show || !show.id) {
    throw new SyntaxError('Show response was invalid')
  }

  const item = tvToItem(show)

  const days = show.schedule?.days || []

  const schedule = days.length
    ? `${days.join(', ')}${
        show.schedule.time
          ? ` at ${show.schedule.time}`
          : ''
      }`
    : null

  return {
    item,

    poster: show.image
      ? toHttps(show.image.original || show.image.medium)
      : null,

    summary: stripHtml(show.summary),

    website: show.officialSite,

    facts: [
      ['Rating', item.rating
        ? item.rating.toFixed(1)
        : 'Not rated'],

      ['Genres', item.genres.length
        ? item.genres.join(', ')
        : 'None listed'],

      ['Language', show.language || 'Unknown'],

      ['Premiered', show.premiered || 'Unknown'],

      ['Status', show.status || 'Unknown'],

      ...(schedule
        ? [['Schedule', schedule]]
        : []),
    ],
  }
}

// Get all episodes of a TV show.
export async function getEpisodes(id) {
  const episodes = await fetchJSON(
    `${TVMAZE_BASE}/shows/${id}/episodes`
  )

  if (!Array.isArray(episodes)) {
    throw new SyntaxError(
      'Episode response was not a list'
    )
  }

  return episodes
}
