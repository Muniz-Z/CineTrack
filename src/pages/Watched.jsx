
import { useEffect, useState } from "react";
import { getLists } from "../utils/lists";
import MovieCard from "../components/MovieCard";

function Watched() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setMovies(getLists().watched);
  }, []);

  return (
    <div>
      <h1>Assistidos</h1>
      <p>Filmes que você já assistiu.</p>

      {movies.length === 0 && (
        <p>Você ainda não marcou nenhum filme como assistido.</p>
      )}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Watched;
