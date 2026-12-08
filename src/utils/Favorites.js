const STORAGE_KEY = "cineTrackFavorites";

export function getFavorites() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function isFavorite(id) {
  const favorites = getFavorites();
  return favorites.some((movie) => movie.id === id);
}

export function saveFavorite(movie) {
  const favorites = getFavorites();

  if (!favorites.some((m) => m.id === movie.id)) {
    favorites.push(movie);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }
}

export function removeFavorite(id) {
  const favorites = getFavorites().filter((movie) => movie.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}