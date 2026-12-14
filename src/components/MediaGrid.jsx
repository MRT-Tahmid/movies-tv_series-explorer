import { useState } from 'react'

import MovieCard from './MovieCard'
import DetailsModal from './DetailsModal'

function MediaGrid({
  items = [],
  emptyMessage = 'No results found.',
  isSaved,
  onToggleWatchlist,
  layout = 'grid',     // 'grid', or 'row' for a sideways-scrolling row
}) {
  // The title whose details window is open (null means closed)
  const [selected, setSelected] = useState(null)

  return (
    <>
      {items.length === 0 ? (
        <p className="empty-message">{emptyMessage}</p>
      ) : (
        <div className={layout}>
          {items.map((item) => (
            <MovieCard
              key={item.key}
              item={item}
              isSaved={isSaved ? isSaved(item.key) : false}
              onToggleWatchlist={onToggleWatchlist}
              onViewDetails={setSelected}
            />
          ))}
        </div>
      )}

      {/* Outside the condition, so it stays open if you remove the last saved title */}
      {selected && (
        <DetailsModal
          key={selected.key}
          item={selected}
          isSaved={isSaved ? isSaved(selected.key) : false}
          onToggleWatchlist={onToggleWatchlist}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  )
}

export default MediaGrid