import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const FALLBACK_POSTER = "https://via.placeholder.com/300x450/1b202b/9ca3af?text=No+Poster";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovie() {
      try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=9236f6af&i=${id}`);
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        console.error("Failed to fetch movie details:", err);
      }
    }
    getMovie();
  }, [id]);

  if (!movie) return <p className="status-msg">Loading movie details...</p>;

  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : FALLBACK_POSTER;

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">
        &larr; Back to search
      </Link>

      <div className="movie-detail">
        <img className="detail-poster" alt={movie.Title} src={poster} />

        <div className="detail-content">
          <h1>{movie.Title}</h1>

          <div className="detail-badges">
            {movie.imdbRating && movie.imdbRating !== "N/A" && (
              <span className="badge badge-rating">IMDb {movie.imdbRating}</span>
            )}
            {movie.Rated && movie.Rated !== "N/A" && (
              <span className="badge">{movie.Rated}</span>
            )}
            {movie.Runtime && movie.Runtime !== "N/A" && (
              <span className="badge">{movie.Runtime}</span>
            )}
            {movie.Released && movie.Released !== "N/A" && (
              <span className="badge">{movie.Released}</span>
            )}
          </div>

          <p className="detail-plot">{movie.Plot}</p>

          <div className="detail-meta-list">
            <p><span>Genre:</span> {movie.Genre}</p>
            <p><span>Director:</span> {movie.Director}</p>
            <p><span>Cast:</span> {movie.Actors}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default MovieDetail;