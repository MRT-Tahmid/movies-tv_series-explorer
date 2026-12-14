function MovieCard({ item, isSaved, onToggleWatchlist, onViewDetails }) {
  return (
    <article className="card">
      <div className="poster">
        {item.image ? (
          <img
            src={item.image}
            alt={`${item.title} poster`}
            loading="lazy"
          />
        ) : (
          <div className="poster-placeholder">
            No poster available
          </div>
        )}

        {item.rating !== null && (
          <span className="badge">
            ★ {item.rating.toFixed(1)}
          </span>
        )}
      </div>

      <div className="card-info">
        <h3>{item.title}</h3>

        <p>{item.year}</p>

        <p>
          {item.type === 'movie' ? 'Movie' : 'TV Show'}
        </p>

        {item.genres?.length > 0 && (
          <p>{item.genres.slice(0, 2).join(' • ')}</p>
        )}

        <div className="card-actions">
          <button
            className={`btn btn-fav btn-small ${isSaved ? 'is-favorite' : ''}`}
            onClick={() => onToggleWatchlist(item)}
          >
            {isSaved ? '♥ Remove from Watchlist' : '＋ Add to Watchlist'}
          </button>

          <button
            type="button"
            className="btn btn-primary btn-small"
            onClick={() => onViewDetails(item)}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  )
}

export default MovieCard