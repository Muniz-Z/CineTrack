
import { useEffect, useState } from "react";
import { getLists } from "../utils/lists";
import MovieCard from "../components/MovieCard";

function Watchlist() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setMovies(getLists().watchlist);
  }, []);

  return (
    <div>
      <h1>Pendentes</h1>
      <p>Filmes que você pretende assistir.</p>

      {movies.length === 0 && (
        <p>Nenhum filme na sua lista de pendentes.</p>
      )}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Watchlist;
