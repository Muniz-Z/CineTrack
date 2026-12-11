
import { useEffect, useState } from "react";
import MovieCard from "../MovieCard";
import SkeletonMovieCard from "../SkeletonMovieCard";
import { Link } from "react-router-dom";
import Icon from "../Icon";
import "./RecentReleases.css";


function RecentReleases() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/now_playing?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=pt-BR`
        );

        const data = await response.json();
        setMovies(data.results || []);
      } catch (error) {
        console.error("Erro ao buscar lançamentos:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  return (
    <section className="recent-releases">
      <div className="recent-releases-header">
        <div>
          <h2>Lançamentos recentes</h2>
          <p>Confira os filmes que estão em cartaz</p>
        </div>
        <Link to="/lançamentos">Ver todos<Icon name="arrow" size={15} /></Link>
      </div>

      <div className="recent-releases-grid">
        {loading
          ? Array.from({ length: 5 }).map((_, index) => (
              <SkeletonMovieCard key={index} />
            ))
          : movies.slice(0, 5).map((movie) => (
              <MovieCard
              key={movie.id}
              movie={movie}
              variant="compact"
            />
            ))}
      </div>
    </section>
  );
}

export default RecentReleases;
