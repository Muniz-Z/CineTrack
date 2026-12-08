import { getFavorites } from "./Favorites";
import { GENRES_MAP } from "./genres";

export function getStats() {
  const favorites = getFavorites();

  const totalMovies = favorites.length;

  if (totalMovies === 0) {
    return {
      totalMovies: 0,
      averageRating: 0,
      topGenreId: null,
      totalHours: 0,
      genreStats: {},
      weeklyActivity: {},
    };
  }

  // ⭐ Média de nota
  const averageRating =
    favorites.reduce((sum, movie) => sum + movie.vote_average, 0) /
    totalMovies;

  // 🎭 Contagem de gêneros
  const genreCount = {};
  favorites.forEach((movie) => {
  movie.genre_ids?.forEach((id) => {
    genreCount[id] = (genreCount[id] || 0) + 1;
  });
});
    
  // 🎭 Converter gêneros ID → Nome
const genreStats = {};

Object.entries(genreCount).forEach(([id, count]) => {
  const name = GENRES_MAP[id] || "Outro";
  genreStats[name] = count;
});
 const topGenre = Object.keys(genreStats).reduce((a, b) =>
  genreStats[a] > genreStats[b] ? a : b
);
  // ⏱ Horas assistidas (estimativa: duração média 2h)
  const totalHours = totalMovies * 2;

  // 📊 Atividade semanal
  const weeklyActivity = {};

  favorites.forEach((movie) => {
    const date = new Date(movie.favoritedAt || Date.now());
    const day = date.toLocaleDateString("pt-BR", { weekday: "short" });

    weeklyActivity[day] = (weeklyActivity[day] || 0) + 1;
  });
 // Dados para gráfico de gêneros
  const genresData = Object.entries(genreCount).map(([genre, count]) => ({
    genre,
    count,
  }));
 return {
  totalMovies,
  averageRating: averageRating.toFixed(1),
  topGenre,
  totalHours,
  genreStats,
  weeklyActivity,
};
}