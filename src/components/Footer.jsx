// Footer shown under every page
function Footer() {
  return (
    <footer className="footer">
      <strong>Movies &amp; TV Explorer</strong>
      <p>Find movies and shows, read details and keep one watchlist.</p>
      <p>
        TV data provided by{' '}
        <a href="https://www.tvmaze.com" target="_blank" rel="noopener noreferrer">TVmaze</a>.
        Movie data from{' '}
        <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer">TMDB</a>.
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
      <p>&copy; 2026 Movies &amp; TV Explorer. Made for CSE-2340.</p>
    </footer>
  )
}

export default Footer