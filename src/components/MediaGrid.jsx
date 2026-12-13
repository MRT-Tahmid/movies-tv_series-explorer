
import MovieCard from './MovieCard'

function MediaGrid({
  items = [],
  emptyMessage = 'No results found.',
  isSaved,
  onToggleWatchlist,
}) {
  if (items.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>
  }

  return (
    <div className="grid">
      {items.map(item => (
        <MovieCard
          key={item.key}
          item={item}
          isSaved={isSaved ? isSaved(item.key) : false}
          onToggleWatchlist={onToggleWatchlist}
        />
      ))}
    </div>
  )
}

export default MediaGrid
