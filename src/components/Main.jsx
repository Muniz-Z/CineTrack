import { useState } from "react";
import Nav from "./Nav";
import MovieCard from "./MovieCard";

function Main() {
  const [favorites, setFavorites] = useState([]);

  const movies = [
    {
      id: 1,
      title: "Interestelar",
      description: "Uma jornada pelo espaço e tempo.",
      image: "https://via.placeholder.com/200",
    },
    {
      id: 2,
      title: "Clube da Luta",
      description: "Drama psicológico intenso.",
      image: "https://via.placeholder.com/200",
    },
  ];

  function toggleFavorite(movie) {
    const isFavorite = favorites.find((fav) => fav.id === movie.id);

    if (isFavorite) {
      setFavorites(favorites.filter((fav) => fav.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  }

  return (
    <div>
      <Nav />

      <p>Favoritos: {favorites.length}</p>

      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleFavorite={toggleFavorite}
          isFavorite={favorites.some((fav) => fav.id === movie.id)}
        />
      ))}
    </div>
  );
}

export default Main;