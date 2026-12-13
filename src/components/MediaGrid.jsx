
import MovieCard from './MovieCard'

function MediaGrid({ items = [], emptyMessage = 'No results found.' }) {
  if (items.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>
  }

  return (
    <div className="grid">
      {items.map(item => (
        <MovieCard key={item.key} item={item} />
      ))}
    </div>
  )
}

export default MediaGrid
