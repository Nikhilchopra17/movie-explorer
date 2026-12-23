import { useState, useEffect, useRef } from "react";
import MovieList from "../components/MovieList";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef();

  const fetchMovies = async (query) => {
    setLoading(true);
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=9236f6af&s=${encodeURIComponent(query)}`);
      const data = await res.json();
      setMovies(data.Search || []);
    } catch (err) {
      console.error("Failed to fetch movies:", err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies("One Piece");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = inputRef.current.value.trim();
    if (query) fetchMovies(query);
  };

  return (
    <main className="home">
      <header className="hero">
        <h1>Discover your next watch</h1>
        <p>Search movies, series, and classics in one place.</p>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            ref={inputRef}
            className="searchInput"
            placeholder="Search for a movie..."
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </header>

      {loading ? (
        <p className="status-msg">Loading movies...</p>
      ) : (
        <MovieList movies={movies} />
      )}
    </main>
  );
}

export default Home;