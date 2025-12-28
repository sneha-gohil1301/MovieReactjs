import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div style={{ width: "200px", margin: "15px" }}>
      <img
        src={movie.Poster}
        alt={movie.Title}
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <h4>{movie.Title}</h4>
      <p>{movie.Year}</p>

      <Link to={`/movie/${movie.imdbID}`}>
        <button style={{ padding: "8px 12px", marginTop: "5px" }}>View Details</button>
      </Link>
    </div>
  );
}

export default MovieCard;
