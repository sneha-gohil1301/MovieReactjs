import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_KEY = "https://www.omdbapi.com/?i=tt3896198&apikey=fd92d84a";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{movie.Title}</h2>

      <img
        src={movie.Poster}
        alt={movie.Title}
        style={{ width: "250px", borderRadius: "10px" }}
      />

      <p><strong>Year:</strong> {movie.Year}</p>
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <p><strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}</p>
    </div>
  );
}

export default MovieDetails;
