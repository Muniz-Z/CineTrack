import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getLists } from "../utils/lists";
import MovieCard from "../components/MovieCard";
import Icon from "../components/Icon";

function Watched() {
  const [movies, setMovies] = useState(() => getLists().watched);
  const [sort, setSort] = useState("recent");

  const visibleMovies = useMemo(() => {
    const copy = [...movies];
    if (sort === "title") return copy.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "rating") return copy.sort((a, b) => b.vote_average - a.vote_average);
    return copy.sort((a, b) => (b.watchedAt || 0) - (a.watchedAt || 0));
  }, [movies, sort]);

  function refresh(action, id) {
    if (action === "watched-removed") {
      setMovies((current) => current.filter((movie) => movie.id !== id));
    }
  }

  return (
    <div className="page-shell">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Minha biblioteca</span>
          <h1>Assistidos</h1>
          <p>Seu histórico pessoal de filmes e histórias já vividas.</p>
        </div>
        <span className="page-count">{movies.length} {movies.length === 1 ? "filme" : "filmes"}</span>
      </header>

      {movies.length > 0 && (
        <div className="catalog-toolbar">
          <Icon name="check" size={18} />
          <span className="toolbar-caption">Seu histórico</span>
          <div className="toolbar-spacer" />
          <select className="select-control" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="recent">Assistidos recentemente</option>
            <option value="title">Ordem alfabética</option>
            <option value="rating">Melhor avaliados</option>
          </select>
        </div>
      )}

      {movies.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><Icon name="check" size={24} /></div>
          <h2>Nenhum filme no histórico</h2>
          <p>Quando marcar um filme como assistido, ele aparecerá aqui. Você poderá removê-lo a qualquer momento.</p>
          <Link className="primary-button" to="/buscar">Descobrir filmes <Icon name="arrow" size={16} /></Link>
        </div>
      ) : (
        <div className="movies-grid">
          {visibleMovies.map((movie) => <MovieCard key={movie.id} movie={movie} onLibraryChange={refresh} />)}
        </div>
      )}
    </div>
  );
}

export default Watched;
