import { useState } from "react";
import "./MovieCard.css";
import { Link } from "react-router-dom";
import {
  saveFavorite,
  removeFavorite,
  isFavorite,
} from "../utils/Favorites";

import {
  addToWatchlist,
  addToWatched,
  isInWatchlist,
  isWatched,
} from "../utils/lists";

function MovieCard({ movie, variant = "default" }) {
  const [favorite, setFavorite] = useState(isFavorite(movie.id));
  const [watchlist, setWatchlist] = useState(isInWatchlist(movie.id));
  const [watched, setWatched] = useState(isWatched(movie.id));

  function handleFavorite() {
    favorite ? removeFavorite(movie.id) : saveFavorite(movie);
    setFavorite(!favorite);
  }

  function handleWatchlist() {
    addToWatchlist(movie);
    setWatchlist(true);
  }

  function handleWatched() {
    addToWatched(movie);
    setWatched(true);
    setWatchlist(false);
  }

  return (
    <div className={`movie-card ${variant === "horizontal" ? "movie-card-horizontal" : ""}`}>
     <Link to={`/movie/${movie.id}`}>
        <img
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={movie.title}
        />
    </Link>

<div className="movie-card-info">
  <h3>
    <Link to={`/movie/${movie.id}`}>
      {movie.title}
    </Link>
  </h3>

  <div className="movie-actions">
        <button onClick={handleFavorite}>
          {favorite ? "❤️" : "🤍"}
        </button>

        {!watched && (
          <button onClick={handleWatchlist}>
            {watchlist ? "⏰" : "➕ Quero ver"}
          </button>
        )}

                <button onClick={handleWatched}>
          ✅ Assistido
        </button>
      </div>
    </div>
  </div>
);
}

export default MovieCard;