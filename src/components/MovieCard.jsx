import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import "./MovieCard.css";
import { GENRES_MAP } from "../utils/genres";
import {
  saveFavorite,
  removeFavorite,
  isFavorite,
} from "../utils/Favorites";
import {
  addToWatchlist,
  addToWatched,
  removeFromWatchlist,
  removeFromWatched,
  isInWatchlist,
  isWatched,
} from "../utils/lists";

function MovieCard({ movie, variant = "default", onLibraryChange }) {
  const [favorite, setFavorite] = useState(isFavorite(movie.id));
  const [watchlist, setWatchlist] = useState(isInWatchlist(movie.id));
  const [watched, setWatched] = useState(isWatched(movie.id));

  const year = (movie.release_date || "").slice(0, 4) || "Em breve";
  const genres = (movie.genre_ids || [])
    .slice(0, 2)
    .map((id) => GENRES_MAP[id])
    .filter(Boolean)
    .join(" • ");

  function notify(action) {
    onLibraryChange?.(action, movie.id);
  }

  function handleFavorite() {
    if (favorite) {
      removeFavorite(movie.id);
      notify("favorite-removed");
    } else {
      saveFavorite(movie);
      notify("favorite-added");
    }
    setFavorite(!favorite);
  }

  function handleWatchlist() {
    if (watchlist) {
      removeFromWatchlist(movie.id);
      setWatchlist(false);
      notify("watchlist-removed");
    } else {
      addToWatchlist(movie);
      setWatchlist(true);
      notify("watchlist-added");
    }
  }

  function handleWatched() {
    if (watched) {
      removeFromWatched(movie.id);
      setWatched(false);
      notify("watched-removed");
    } else {
      addToWatched(movie);
      setWatched(true);
      setWatchlist(false);
      notify("watched-added");
    }
  }

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <article className={`movie-card movie-card-${variant}`}>
      <div className="movie-poster-wrap">
        <Link to={`/movie/${movie.id}`} className="movie-poster-link">
          {poster ? (
            <img src={poster} alt={`Pôster de ${movie.title}`} className="movie-poster" />
          ) : (
            <div className="movie-poster-placeholder">CineTrack</div>
          )}
          <div className="movie-poster-overlay">
            <span>Ver detalhes</span>
            <Icon name="arrow" size={16} />
          </div>
        </Link>
        <button
          className={`movie-favorite ${favorite ? "is-active" : ""}`}
          onClick={handleFavorite}
          aria-label={favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          title={favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        >
          <Icon name="heart" size={17} />
        </button>
        {movie.vote_average > 0 && (
          <span className="movie-rating">
            <Icon name="star" size={13} />
            {movie.vote_average.toFixed(1)}
          </span>
        )}
      </div>

      <div className="movie-card-info">
        <div className="movie-copy">
          <h3><Link to={`/movie/${movie.id}`}>{movie.title}</Link></h3>
          <p className="movie-meta">
            <span>{year}</span>
            {genres && <><i /> <span>{genres}</span></>}
          </p>
        </div>

        <div className="movie-actions">
          {!watched && (
            <button
              className={watchlist ? "is-active" : ""}
              onClick={handleWatchlist}
              title={watchlist ? "Remover dos pendentes" : "Adicionar aos pendentes"}
            >
              <Icon name="bookmark" size={16} />
              <span>{watchlist ? "Na lista" : "Quero ver"}</span>
            </button>
          )}
          <button
            className={watched ? "is-active" : ""}
            onClick={handleWatched}
            title={watched ? "Desmarcar como assistido" : "Marcar como assistido"}
          >
            <Icon name={watched ? "trash" : "check"} size={16} />
            <span>{watched ? "Remover" : "Assistido"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
