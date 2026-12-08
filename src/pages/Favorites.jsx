import { useEffect, useState } from "react";
import { getFavorites } from "../utils/Favorites";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  return (
    <div>
      <h1>Minha Lista</h1>

      {favorites.length === 0 && <p>Nenhum filme favorito.</p>}

      <div className="movies-grid">
        {favorites.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;