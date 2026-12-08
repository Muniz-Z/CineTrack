
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./FeaturedMovie.css";

function FeaturedMovie() {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=pt-BR`
        );

        const data = await response.json();
        setMovie(data.results[0]);
      } catch (error) {
        console.error("Erro ao buscar filme destaque", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFeatured();
  }, []);

  if (loading) {
    return <div className="featured-loading">Carregando destaque...</div>;
  }

  if (!movie) return null;

  return (
    <section
      className="featured-movie"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(11, 13, 20, 0.98) 0%,
            rgba(11, 13, 20, 0.85) 45%,
            rgba(11, 13, 20, 0.2) 100%
          ),
          url(https://image.tmdb.org/t/p/original${movie.backdrop_path})
        `,
      }}
    >
      <div className="featured-content">
        <span className="featured-label">
          <span className="featured-dot"></span>
          DESTAQUE DA SEMANA
        </span>

        <h2>{movie.title}</h2>

        <div className="featured-info">
          <span className="featured-rating">
            <img src="/images/icons/star.svg" alt="" />
            {movie.vote_average?.toFixed(1)}
          </span>

          {movie.release_date && (
            <span>{movie.release_date.slice(0, 4)}</span>
          )}
        </div>

        <p>
          {movie.overview || "Sinopse indisponível."}
        </p>

        <Link
          to={`/movie/${movie.id}`}
          className="featured-button"
        >
          Ver detalhes <span>↗</span>
        </Link>
      </div>
    </section>
  );
}

export default FeaturedMovie;
