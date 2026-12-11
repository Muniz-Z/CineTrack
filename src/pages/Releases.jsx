import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import Icon from "../components/Icon";

function Releases() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  async function fetchReleases(pageNumber) {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/now_playing?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=pt-BR&page=${pageNumber}`
      );
      if (!response.ok) throw new Error("Erro ao buscar lançamentos.");
      const data = await response.json();
      setMovies((previous) => pageNumber === 1 ? data.results || [] : [...previous, ...(data.results || [])]);
      setHasMore(pageNumber < data.total_pages);
    } catch (error) {
      console.error("Erro ao buscar lançamentos:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => { fetchReleases(1); }, []);

  function handleLoadMore() {
    const nextPage = page + 1;
    setPage(nextPage);
    setLoadingMore(true);
    fetchReleases(nextPage);
  }

  const featured = movies[0];

  return (
    <div className="page-shell">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Agora nos cinemas</span>
          <h1>Lançamentos</h1>
          <p>Novidades, grandes estreias e histórias que acabaram de chegar.</p>
        </div>
        {!loading && <span className="page-count">{movies.length} títulos</span>}
      </header>

      {loading ? (
        <div className="movies-grid loading-grid">
          {Array.from({ length: 10 }).map((_, index) => <div className="movie-card-skeleton" key={index} />)}
        </div>
      ) : (
        <>
          {featured && (
            <section
              className="release-feature"
              style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${featured.backdrop_path})` }}
            >
              <div className="release-feature-content">
                <span className="eyebrow">Estreia em destaque</span>
                <h2>{featured.title}</h2>
                <p>{featured.overview || "Uma das principais estreias em cartaz nesta semana."}</p>
                <div className="release-feature-meta">
                  <span>{(featured.release_date || "").slice(0, 4)}</span>
                  <span>Nota {featured.vote_average?.toFixed(1)}</span>
                </div>
                <Link className="primary-button" to={`/movie/${featured.id}`}>
                  Ver detalhes <Icon name="arrow" size={16} />
                </Link>
              </div>
            </section>
          )}

          <div className="section-heading">
            <div>
              <h2>Todos os lançamentos</h2>
              <p>Explore o que está em cartaz agora</p>
            </div>
          </div>
          <div className="movies-grid">
            {movies.slice(1).map((movie) => <MovieCard key={movie.id} movie={movie} />)}
          </div>
          {hasMore && (
            <div className="load-more-wrap">
              <button className="secondary-button" onClick={handleLoadMore} disabled={loadingMore}>
                {loadingMore ? "Carregando..." : "Carregar mais filmes"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Releases;
