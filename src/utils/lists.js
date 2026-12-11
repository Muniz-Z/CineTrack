const STORAGE_KEY = "movieLists";

function getInitialData() {
  return {
    watchlist: [],
    watched: [],
  };
}

export function getLists() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : getInitialData();
}

function saveLists(lists) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
}

export function addToWatchlist(movie) {
  const lists = getLists();

  if (!lists.watchlist.find((m) => m.id === movie.id)) {
    lists.watchlist.push({
      ...movie,
      addedAt: Date.now(),
    });
  }

  saveLists(lists);
}

export function addToWatched(movie) {
  const lists = getLists();

  // remove da watchlist se existir
  lists.watchlist = lists.watchlist.filter((m) => m.id !== movie.id);

  if (!lists.watched.find((m) => m.id === movie.id)) {
    lists.watched.push({
      ...movie,
      watchedAt: Date.now(),
    });
  }

  saveLists(lists);
}

export function removeFromWatchlist(movieId) {
  const lists = getLists();
  lists.watchlist = lists.watchlist.filter((movie) => movie.id !== movieId);
  saveLists(lists);
}

export function removeFromWatched(movieId) {
  const lists = getLists();
  lists.watched = lists.watched.filter((movie) => movie.id !== movieId);
  saveLists(lists);
}

export function removeFromLists(movieId) {
  const lists = getLists();

  lists.watchlist = lists.watchlist.filter((m) => m.id !== movieId);
  lists.watched = lists.watched.filter((m) => m.id !== movieId);

  saveLists(lists);
}
export function isInWatchlist(movieId) {
  const lists = getLists();
  return lists.watchlist.some((m) => m.id === movieId);
}

export function isWatched(movieId) {
  const lists = getLists();
  return lists.watched.some((m) => m.id === movieId);
}
