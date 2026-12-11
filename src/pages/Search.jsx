import { useEffect, useMemo, useState } from "react";
import MovieCard from "../components/MovieCard";
import Icon from "../components/Icon";
import { GENRES_MAP } from "../utils/genres";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [genre, setGenre] = useState("all");
  const [sort, setSort] = useState("relevance");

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
        if (!response.ok) throw new Error("Erro ao pesquisar filmes.");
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
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 400);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query]);

  const visibleMovies = useMemo(() => {
    const filtered = genre === "all"
      ? [...movies]
      : movies.filter((movie) => movie.genre_ids?.includes(Number(genre)));
    if (sort === "rating") return filtered.sort((a, b) => b.vote_average - a.vote_average);
    if (sort === "recent") return filtered.sort((a, b) => (b.release_date || "").localeCompare(a.release_date || ""));
    return filtered;
  }, [movies, genre, sort]);

  return (
    <div className="page-shell">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Descobrir</span>
          <h1>Buscar filmes</h1>
          <p>Encontre sua próxima história e organize tudo em um só lugar.</p>
        </div>
        {searched && <span className="page-count">{visibleMovies.length} resultados</span>}
      </header>

      <div className="catalog-toolbar">
        <label className="search-field">
          <Icon name="search" size={18} />
          <input
            type="search"
            placeholder="Busque por título, saga ou palavra-chave..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoFocus
          />
        </label>
        <div className="toolbar-spacer" />
        <select className="select-control" value={genre} onChange={(event) => setGenre(event.target.value)}>
          <option value="all">Todos os gêneros</option>
          {Object.entries(GENRES_MAP).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
        <select className="select-control" value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="relevance">Mais relevantes</option>
          <option value="rating">Melhor avaliados</option>
          <option value="recent">Mais recentes</option>
        </select>
      </div>

      {loading && (
        <div className="movies-grid loading-grid">
          {Array.from({ length: 10 }).map((_, index) => <div className="movie-card-skeleton" key={index} />)}
        </div>
      )}

      {!loading && !searched && (
        <div className="empty-state">
          <div className="empty-state-icon"><Icon name="search" size={24} /></div>
          <h2>O que vamos assistir?</h2>
          <p>Digite pelo menos dois caracteres para encontrar filmes e adicioná-los à sua biblioteca.</p>
        </div>
      )}

      {!loading && searched && visibleMovies.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon"><Icon name="search" size={24} /></div>
          <h2>Nenhum filme encontrado</h2>
          <p>Tente outro título ou remova o filtro de gênero para ampliar os resultados.</p>
        </div>
      )}

      {!loading && visibleMovies.length > 0 && (
        <div className="movies-grid">
          {visibleMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      )}
    </div>
  );
}

export default Search;
