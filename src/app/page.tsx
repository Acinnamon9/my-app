// app/page.tsx
"use client";

import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movie, setMovie] = useState<any>(null);
  const [error, setError] = useState("");

  const searchMovie = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMovie(null);

    const res = await fetch(`/api/search?title=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (data.Response === "True") {
      setMovie(data);
    } else {
      setError(data.Error || "Movie not found");
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🎬 Movie Search</h1>
      <form onSubmit={searchMovie}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter movie title"
          style={{ padding: "0.5rem", width: "70%" }}
        />
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Search
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {movie && (
        <div style={{ marginTop: "2rem", display: "flex", gap: "2rem" }}>
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "/no-poster.jpg"}
            alt={movie.Title}
            width={200}
          />
          <div>
            <h2>
              {movie.Title} ({movie.Year})
            </h2>
            <p>
              <strong>Genre:</strong> {movie.Genre}
            </p>
            <p>
              <strong>Director:</strong> {movie.Director}
            </p>
            <p>
              <strong>IMDb Rating:</strong> {movie.imdbRating || "N/A"}
            </p>
            <p>{movie.Plot}</p>
          </div>
        </div>
      )}
    </div>
  );
}
