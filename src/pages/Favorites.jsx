import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getFavorites } from "../utils/Favorites";
import MovieCard from "../components/MovieCard";
import Icon from "../components/Icon";

function Favorites() {
  const [favorites, setFavorites] = useState(() => getFavorites());
  const [sort, setSort] = useState("title");

  const visibleMovies = useMemo(() => {
    const copy = [...favorites];
    if (sort === "rating") return copy.sort((a, b) => b.vote_average - a.vote_average);
    if (sort === "recent") return copy.sort((a, b) => (b.release_date || "").localeCompare(a.release_date || ""));
    return copy.sort((a, b) => a.title.localeCompare(b.title));
  }, [favorites, sort]);

  function refresh(action, id) {
    if (action === "favorite-removed") {
      setFavorites((current) => current.filter((movie) => movie.id !== id));
    }
  }

  return (
    <div className="page-shell">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Minha biblioteca</span>
          <h1>Favoritos</h1>
          <p>Uma coleção especial com os filmes que conquistaram você.</p>
        </div>
        <span className="page-count">{favorites.length} {favorites.length === 1 ? "favorito" : "favoritos"}</span>
      </header>

      {favorites.length > 0 && (
        <div className="catalog-toolbar">
          <Icon name="heart" size={18} />
          <span className="toolbar-caption">Sua seleção pessoal</span>
          <div className="toolbar-spacer" />
          <select className="select-control" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="title">Ordem alfabética</option>
            <option value="rating">Melhor avaliados</option>
            <option value="recent">Lançamentos recentes</option>
          </select>
        </div>
      )}

      {favorites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><Icon name="heart" size={24} /></div>
          <h2>Guarde seus filmes preferidos</h2>
          <p>Use o coração nos cards para criar uma coleção que tenha a sua cara.</p>
          <Link className="primary-button" to="/buscar">Encontrar favoritos <Icon name="arrow" size={16} /></Link>
        </div>
      ) : (
        <div className="movies-grid">
          {visibleMovies.map((movie) => <MovieCard key={movie.id} movie={movie} onLibraryChange={refresh} />)}
        </div>
      )}
    </div>
  );
}

export default Favorites;
