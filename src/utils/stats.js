import { GENRES_MAP } from "./genres";
import { getLists } from "./lists";

export function getStats() {
const { watched } = getLists();

const totalMovies = watched.length;

  if (totalMovies === 0) {
    return {
      totalMovies: 0,
      averageRating: 0,
      topGenre: null,
      totalHours: 0,
      genreStats: {},
      weeklyActivity: {},
    };
  }

  // ⭐ Média de nota
  const averageRating =
  watched.reduce((sum, movie) => sum + (movie.vote_average || 0), 0) /
  totalMovies;

  // 🎭 Contagem de gêneros
  const genreCount = {};

watched.forEach((movie) => {
  const mainGenre = movie.genre_ids?.[0];

  if (mainGenre) {
    genreCount[mainGenre] = (genreCount[mainGenre] || 0) + 1;
  }
});
    
  // 🎭 Converter gêneros ID → Nome
const genreStats = {};

Object.entries(genreCount).forEach(([id, count]) => {
  const name = GENRES_MAP[id] || "Outro";
  genreStats[name] = count;
});
 const topGenre = Object.keys(genreStats).length
  ? Object.keys(genreStats).reduce((a, b) =>
      genreStats[a] > genreStats[b] ? a : b
    )
  : null;
  // ⏱ Horas assistidas (estimativa: duração média 2h)
  const totalHours = totalMovies * 2;

  // 📊 Atividade semanal
  const weeklyActivity = {};

 watched.forEach((movie) => {
  if (!movie.watchedAt) return;

  const date = new Date(movie.watchedAt);
  const day = ["dom.", "seg.", "ter.", "qua.", "qui.", "sex.", "sáb."][date.getDay()];

  weeklyActivity[day] = (weeklyActivity[day] || 0) + 1;
});

 return {
  totalMovies,
  averageRating: averageRating.toFixed(1),
  topGenre,
  totalHours,
  genreStats,
  weeklyActivity,
};
}