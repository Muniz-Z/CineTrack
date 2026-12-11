import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getLists } from "../utils/lists";
import MovieCard from "../components/MovieCard";
import Icon from "../components/Icon";

function Watchlist() {
  const [movies, setMovies] = useState(() => getLists().watchlist);
  const [sort, setSort] = useState("recent");

  const visibleMovies = useMemo(() => {
    const copy = [...movies];
    if (sort === "title") return copy.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "rating") return copy.sort((a, b) => b.vote_average - a.vote_average);
    return copy.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
  }, [movies, sort]);

  function refresh(action, id) {
    if (action === "watchlist-removed" || action === "watched-added") {
      setMovies((current) => current.filter((movie) => movie.id !== id));
    }
  }

  return (
    <div className="page-shell">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Minha biblioteca</span>
          <h1>Pendentes</h1>
          <p>Os filmes que você separou para assistir no momento certo.</p>
        </div>
        <span className="page-count">{movies.length} {movies.length === 1 ? "filme" : "filmes"}</span>
      </header>

      {movies.length > 0 && (
        <div className="catalog-toolbar">
          <Icon name="bookmark" size={18} />
          <span className="toolbar-caption">Sua lista para assistir</span>
          <div className="toolbar-spacer" />
          <select className="select-control" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="recent">Adicionados recentemente</option>
            <option value="title">Ordem alfabética</option>
            <option value="rating">Melhor avaliados</option>
          </select>
        </div>
      )}

      {movies.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><Icon name="bookmark" size={24} /></div>
          <h2>Sua lista está pronta para começar</h2>
          <p>Salve filmes interessantes e encontre todos eles aqui quando estiver decidindo o que assistir.</p>
          <Link className="primary-button" to="/buscar">Buscar filmes <Icon name="arrow" size={16} /></Link>
        </div>
      ) : (
        <div className="movies-grid">
          {visibleMovies.map((movie) => <MovieCard key={movie.id} movie={movie} onLibraryChange={refresh} />)}
        </div>
      )}
    </div>
  );
}

export default Watchlist;
