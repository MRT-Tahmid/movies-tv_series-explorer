
function MovieCard({ item }) {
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
      </div>
    </article>
  )
}

export default MovieCard
