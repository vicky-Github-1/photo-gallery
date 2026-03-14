export const ACTIONS = {
  TOGGLE: "TOGGLE",
};

export function favouritesReducer(state, action) {
  if (action.type !== ACTIONS.TOGGLE) {
    return state;
  }

  const next = new Set(state);
  next.has(action.payload)
    ? next.delete(action.payload)
    : next.add(action.payload);
  return next;
}

const STORAGE_KEY = "photo-gallery-favourites";

export function loadFavourites() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export function saveFavourites(favourites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(favourites)));
  } catch {
    // Ignore storage errors.
  }
}
