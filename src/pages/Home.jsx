import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import SkeletonMovieCard from "../components/SkeletonMovieCard";
import FeaturedMovie from "../components/FeaturedMovie";
import MovieRow from "../components/MovieRow";
import Lists from "../components/Lists/Lists"
import LibrarySummary from "../components/Home/LibrarySummary";
import RecentReleases from "../components/Home/RecentReleases";


function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timeout);
  }, [search]);

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);

      const url = debouncedSearch
        ? `https://api.themoviedb.org/3/search/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=pt-BR&query=${debouncedSearch}`
        : `https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=pt-BR`;

      const response = await fetch(url);
      const data = await response.json();
      setMovies(data.results || []);
      setLoading(false);
    }

    fetchMovies();
  }, [debouncedSearch]);

return (
  <div className="home-page">
    <FeaturedMovie />
    <LibrarySummary />
    <RecentReleases />
  </div>
);
}

export default Home;