
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const searchTerm = query.trim();

    if (searchTerm.length < 2) {
      setMovies([]);
      setLoading(false);
      setSearched(false);
      return;
    }

    const controller = new AbortController();

    setLoading(true);

    const timeout = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=pt-BR&query=${encodeURIComponent(searchTerm)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Erro ao pesquisar filmes.");
        }

        const data = await response.json();

        setMovies(data.results || []);
        setSearched(true);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Erro ao pesquisar filmes:", error);
          setMovies([]);
          setSearched(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query]);

  return (
    <div>
      <h1>Buscar filmes</h1>
      <p>Encontre filmes para adicionar à sua biblioteca.</p>

      <input
        type="text"
        placeholder="Digite o nome de um filme..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {query.trim().length < 2 && (
        <p>Digite pelo menos 2 caracteres para pesquisar.</p>
      )}

      {loading && <p>Pesquisando filmes...</p>}

      {!loading && searched && movies.length === 0 && (
        <p>Nenhum filme encontrado.</p>
      )}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Search;
