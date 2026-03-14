import { useState, useReducer, useCallback, useMemo, useEffect } from 'react'

import { useFetchPhotos }  from '../hooks/useFetchPhotos'
import {
  favouritesReducer,
  ACTIONS,
  loadFavourites,
  saveFavourites,
} from '../reducers/favoritesReducer'
import SearchBar      from './SearchBar'
import PhotoCard      from './PhotoCard'
import LoadingSpinner from './LoadingSpinner'

export default function Gallery() {

  const { photos, loading, error } = useFetchPhotos()

  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    undefined,          
    loadFavourites       
  )


  useEffect(() => {
    saveFavourites(favourites)
  }, [favourites])


  const [query, setQuery] = useState('')

 
  const handleSearchChange = useCallback((e) => {
    setQuery(e.target.value)
  }, [])


  const filteredPhotos = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return photos  
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(trimmed)
    )
  }, [photos, query])

  const handleToggleFavourite = useCallback((id) => {
    dispatch({ type: ACTIONS.TOGGLE, payload: id })
  }, [])


  return (
    <div className="relative h-screen overflow-hidden px-4 py-4">
      
      <section className="relative z-10 mx-auto max-w-7xl h-full rounded-3xl border border-stone-800 bg-stone-950/75 px-5 py-5 shadow-2xl shadow-stone-950/40 backdrop-blur-sm sm:px-8 md:px-10 flex flex-col">

        <header className="mb-4 flex-shrink-0 text-center">
          <span className="inline-flex items-center rounded-full border border-stone-700 bg-stone-900/80 px-4 py-1 font-body text-[11px] tracking-[0.2em] text-stone-300 uppercase">
            Fresh Visual Collection
          </span>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold text-stone-100 mb-2 tracking-tight">
            Photo Gallery
          </h1>
          <p className="font-body text-stone-400 text-sm tracking-[0.15em] uppercase">
            Curated from Unsplash via Picsum
          </p>
        </header>

        {/* ── Search bar — static  */}
        <div className="mb-4 flex-shrink-0">
          <SearchBar value={query} onChange={handleSearchChange} />
        </div>

        {/* ── Loading state  */}
        {loading && <LoadingSpinner />}

        {/* ── Error state  */}
        {error && (
          <div className="flex flex-col items-center justify-center flex-1 gap-3 text-center">
            <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71
                   c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15.75h.007v.008H12v-.008z" />
            </svg>
            <p className="font-body text-rose-400 font-medium">Something went wrong</p>
            <p className="font-body text-stone-500 text-sm">{error}</p>
          </div>
        )}

        {/* ── Photo grid section  */}
        {!loading && !error && (
          <>
            {/* Stats bar — static */}
            <div className="mb-4 flex-shrink-0 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-800 bg-stone-900/70 px-4 py-3">
              <p className="font-body text-xs tracking-wide text-stone-400">
                {filteredPhotos.length === 0
                  ? 'No photos match your search.'
                  : `Showing ${filteredPhotos.length} photo${filteredPhotos.length !== 1 ? 's' : ''}`
                }
              </p>
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full border border-stone-700 bg-stone-950 px-3 py-1 font-body text-stone-300">
                  Total {photos.length}
                </span>
                <span className="rounded-full border border-rose-500/40 bg-rose-500/10 px-3 py-1 font-body text-rose-300">
                  Favourites {favourites.size}
                </span>
              </div>
            </div>

            
            <div className="relative flex-1 min-h-0 overflow-hidden">
             
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 z-10
                              bg-gradient-to-b from-stone-950 to-transparent" />

              <div className="h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {/* Responsive grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-6">
                  {filteredPhotos.map((photo) => (
                    <PhotoCard
                      key={photo.id}
                      photo={photo}
                      isFavourite={favourites.has(photo.id)}
                      onToggle={handleToggleFavourite}
                    />
                  ))}
                </div>

                {filteredPhotos.length === 0 && (
                  <div className="mt-16 text-center text-stone-500 font-body text-sm">
                    Try a different author name.
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  )
}