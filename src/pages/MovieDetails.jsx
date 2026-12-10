import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { saveFavorite, removeFavorite, isFavorite } from "../utils/Favorites";
import {
  addToWatchlist,
  addToWatched,
  isInWatchlist,
  isWatched,
} from "../utils/lists";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(false);
  const [watchlist, setWatchlist] = useState(false);
  const [watched, setWatched] = useState(false);

  useEffect(() => {
    async function fetchMovie() {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=pt-BR`
        );

        const data = await response.json();
        setMovie(data);
      } catch (error) {
        console.error("Erro ao buscar filme:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [id]);

  useEffect(() => {
  if (movie) {
    setFavorite(isFavorite(movie.id));
    setWatchlist(isInWatchlist(movie.id));
    setWatched(isWatched(movie.id));
  }
}, [movie]);

  function handleFavorite() {
    if (favorite) {
      removeFavorite(movie.id);
      setFavorite(false);
    } else {
      saveFavorite(movie);
      setFavorite(true);
    }
  }
  function handleWatchlist() {
  addToWatchlist(movie);
  setWatchlist(true);
  setWatched(false);
  }

  function handleWatched() {
    addToWatched(movie);
    setWatched(true);
    setWatchlist(false);
  }

  if (loading) return <p>Carregando detalhes...</p>;
  if (!movie) return <p>Filme não encontrado</p>;

  return (
    <div>
      <h1>{movie.title}</h1>

      <button onClick={handleFavorite}>
        {favorite ? "❤️ Remover dos favoritos" : "🤍 Adicionar aos favoritos"}
      </button>
      {!watched && (
      <button onClick={handleWatchlist}>
        {watchlist ? "⏰ Já está nos pendentes" : "➕ Quero assistir"}
      </button>
      )}

      <button onClick={handleWatched}>
        {watched ? "✅ Já assistido" : "Marcar como assistido"}
      </button>

      <img
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={movie.title}
      />

      <p>{movie.overview}</p>
      <p>⭐ Nota: {movie.vote_average}</p>
    </div>
  );
}

export default MovieDetails;