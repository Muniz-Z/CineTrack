import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import SkeletonMovieCard from "./SkeletonMovieCard";

function MovieRow({ title, genreId }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);

      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${
          import.meta.env.VITE_TMDB_API_KEY
        }&language=pt-BR&with_genres=${genreId}`
      );

      const data = await response.json();
      setMovies(data.results || []);
      setLoading(false);
    }

    fetchMovies();
  }, [genreId]);

  return (
    <section>
      <h2>{title}</h2>

      <div className="row-scroll">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <SkeletonMovieCard key={i} />
            ))
          : movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
      </div>
    </section>
  );
}

export default MovieRow;