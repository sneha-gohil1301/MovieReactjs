import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";

const API_KEY = "https://www.omdbapi.com/?i=tt3896198&apikey=fd92d84a";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=fd92d84a&s=dhamal`)
      .then((res) => res.json())
      .then((data) => setMovies(data.results));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Popular Movies</h2>
      <MovieList movies={movies} />
    </div>
  );
}

export default Home;
