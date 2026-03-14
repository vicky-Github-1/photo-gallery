
# Photo Gallery — React + Vite + Tailwind CSS

A responsive photo gallery app built as a frontend internship pre-screening assignment.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI library |
| Vite 5 | Dev server + bundler |
| Tailwind CSS 3 | Utility-first styling |
| Picsum API | Photo source |

---

## Project Structure

```
photo-gallery/
├── index.html                  # HTML entry point (loads Google Fonts)
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                # React root
    ├── App.jsx                 # Root component (renders Gallery)
    ├── index.css               # Tailwind directives + custom animations
    ├── hooks/
    │   └── useFetchPhotos.js   # Custom hook: fetch + loading + error
    ├── reducers/
    │   └── favouritesReducer.js # useReducer logic + localStorage helpers
    └── components/
        ├── Gallery.jsx         # Main page — wires everything together
        ├── PhotoCard.jsx       # Single photo card with heart toggle
        ├── SearchBar.jsx       # Controlled search input
        └── LoadingSpinner.jsx  # Shown while fetching
```

---

## How to Run Locally

### Step 1 — Install dependencies

```bash
cd photo-gallery
npm install
```

### Step 2 — Start the dev server

```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

### Step 3 — Build for production (optional)

```bash
npm run build
npm run preview
```

---

## Key Requirements Checklist

| Requirement | Implementation |
|---|---|
| React + Vite + Tailwind | ✅ Set up via `vite.config.js` and `tailwind.config.js` |
| No UI libraries | ✅ Plain Tailwind only |
| Functional components only | ✅ All components use `function` syntax |
| Fetch 30 photos on load | ✅ `useFetchPhotos` hook, runs once on mount |
| Loading spinner | ✅ `<LoadingSpinner />` shown while `loading === true` |
| Error message | ✅ Shown if fetch throws or response is not ok |
| Responsive grid (4/2/1 columns) | ✅ `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` |
| Search by author (real-time) | ✅ Filters in-memory; zero extra API calls |
| Favourites with `useReducer` | ✅ `favouritesReducer` with TOGGLE action |
| Favourites persist after refresh | ✅ Saved/loaded via `localStorage` |
| Custom hook `useFetchPhotos` | ✅ Returns `{ photos, loading, error }` |
| `useCallback` for search handler | ✅ In `Gallery.jsx` |
| `useMemo` for filtered list | ✅ In `Gallery.jsx` |

---

## Architecture Explained Simply

```
App
 └── Gallery          (main logic hub)
      ├── useFetchPhotos()          → fetches photos once
      ├── useReducer(reducer, …)    → manages favourites Set
      ├── useState('')              → search query
      ├── useCallback(handler)      → stable search handler reference
      ├── useMemo(filter)           → filtered photo array
      ├── SearchBar                 → controlled input
      └── PhotoCard × N            → photo + author + heart button
```

### Data flow

1. `useFetchPhotos` fires once → fills `photos` array
2. User types → `query` updates → `useMemo` recomputes `filteredPhotos`
3. User clicks heart → `dispatch(TOGGLE)` → `favouritesReducer` returns new Set
4. `useEffect` watches `favourites` → writes to `localStorage`
5. On next page load → `loadFavourites()` hydrates `useReducer` initial state

---

## Tailwind Responsive Breakpoints Used

```
grid-cols-1           → Mobile  (< 640px)
sm:grid-cols-2        → Tablet  (≥ 640px)
lg:grid-cols-4        → Desktop (≥ 1024px)
```