
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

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

      if (!response.ok) {
        throw new Error("Erro ao buscar lançamentos.");
      }

      const data = await response.json();

      setMovies((previous) =>
        pageNumber === 1
          ? data.results || []
          : [...previous, ...(data.results || [])]
      );

      setHasMore(pageNumber < data.total_pages);
    } catch (error) {
      console.error("Erro ao buscar lançamentos:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    fetchReleases(1);
  }, []);

  function handleLoadMore() {
    const nextPage = page + 1;

    setPage(nextPage);
    setLoadingMore(true);
    fetchReleases(nextPage);
  }

  return (
    <div>
      <h1>Lançamentos</h1>
      <p>Confira os filmes que estão atualmente em cartaz.</p>

      {loading ? (
        <p>Carregando lançamentos...</p>
      ) : (
        <>
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          {hasMore && (
            <button
              onClick={handleLoadMore}
              disabled={loadingMore}
            >
              {loadingMore ? "Carregando..." : "Carregar mais"}
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default Releases;
