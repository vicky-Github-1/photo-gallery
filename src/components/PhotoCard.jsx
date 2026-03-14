
export default function PhotoCard({ photo, isFavourite, onToggle }) {
  
  const imageUrl = `https://picsum.photos/id/${photo.id}/600/400`

  return (
    <article className="card-hover fade-in group relative bg-stone-900 rounded-2xl overflow-hidden border border-stone-800">
      {/* ── Photo  */}
      <div className="relative overflow-hidden aspect-[3/2]">
        <img
          src={imageUrl}
          alt={`Photo by ${photo.author}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
 
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      {/* ── Card footer */}
      <div className="flex items-center justify-between px-4 py-3">
        {/* Author name */}
        <p className="font-body text-sm text-stone-300 truncate pr-2">
          {photo.author}
        </p>

        {/* Heart button */}
        <button
          onClick={() => onToggle(photo.id)}
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className="heart-btn flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 rounded-full p-1"
        >
          {isFavourite ? (
            // Filled heart — photo is favourited
            <svg
              className="w-5 h-5 text-rose-500"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                       2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09
                       C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5
                       c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            // Outline heart — not yet favourited
            <svg
              className="w-5 h-5 text-stone-500 group-hover:text-stone-300 transition-colors"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06
                       a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78
                       1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          )}
        </button>
      </div>
    </article>
  )
}