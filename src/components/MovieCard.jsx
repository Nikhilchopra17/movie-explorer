import { Link } from "react-router-dom";

const FALLBACK_POSTER = "https://via.placeholder.com/300x450/1b202b/9ca3af?text=No+Poster";

function MovieCard({ movie }) {
  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : FALLBACK_POSTER;

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      <div className="poster-wrap">
        <img src={poster} alt={movie.Title} loading="lazy" />
      </div>
      <div className="card-info">
        <h3 title={movie.Title}>{movie.Title}</h3>
        <div className="card-meta">
          <span>{movie.Year}</span>
          {movie.Type && <span className="type-badge">{movie.Type}</span>}
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;