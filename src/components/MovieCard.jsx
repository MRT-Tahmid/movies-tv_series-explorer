// One card for a movie or TV show (class names match css/style.css)
function MovieCard({ item, isSaved, onToggleWatchlist, onViewDetails }) {
  return (
    <article className="card">
      <div className="poster-wrap">
        {item.image ? (
          <img
            className="poster"
            src={item.image}
            alt={`Poster for ${item.title}`}
            loading="lazy"
          />
        ) : (
          <div className="poster poster-missing">No poster</div>
        )}

        <span className={`type-badge ${item.type}`}>
          {item.type === 'movie' ? 'Movie' : 'TV show'}
        </span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>

        <p className="card-meta">
          Rating: {item.rating ? item.rating.toFixed(1) : 'Not rated'} | {item.year}
        </p>

        <p className="card-genres">
          {item.genres?.length ? item.genres.join(', ') : 'No genre listed'}
        </p>

        <div className="card-actions">
          <button
            type="button"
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