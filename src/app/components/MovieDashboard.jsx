"use client";

import { useState, useEffect } from "react";

const SearchBar = () => {
  return <></>;
};

const SortSelect = () => {
  return <></>;
};

const MovieList = () => {
  return <></>;
};

const MovieDashboard = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("rating");
  const [favorites, setFavorites] = useState([]);
  const [page, setPage] = useState(1);

  // Fetch movies on mount or page change
  useEffect(() => {
    const fetchMovies = async () => {
      // Mock API call with setTimeout
      const response = await fetch(
        "http://www.omdbapi.com/?i=tt3896198&apikey=341dd03b"
      );

      // const response = await new Promise((resolve) => {
      //   setTimeout(() => {
      //     const mockMovies = Array.from({ length: 10 }, (_, i) => ({
      //       id: (page - 1) * 10 + i + 1,
      //       title: `Movie ${(page - 1) * 10 + i + 1}`,
      //       rating: Math.floor(Math.random() * 10) + 1,
      //       releaseDate: `20${10 + Math.floor(Math.random() * 10)}-01-01`,
      //     }));
      //     resolve({ json: () => mockMovies });
      //   }, 500);
      // });

      const data = await response.json();
      setMovies((prev) => [...prev, ...data]);
    };

    fetchMovies();
  }, [page]);

  // Memoized filtered and sorted movies
  const filteredMovies = useMemo(() => {
    let filtered = movies.filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortOption === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    } else {
      filtered.sort(
        (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)
      );
    }

    return filtered;
  }, [movies, searchTerm, sortOption]);

  // Favorite toggle
  const toggleFavorite = useCallback(
    (id) => {
      setFavorites((prev) =>
        prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
      );
    },
    [setFavorites]
  );

  // Infinite scroll handler
  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 500
    ) {
      setPage((prev) => prev + 1);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Movie Dashboard</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <SortSelect sortOption={sortOption} setSortOption={setSortOption} />
      <MovieList
        movies={filteredMovies}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
    </div>
  );
};

// const MovieDashboard = () => {
//   const [movies, setMovies] = useState([]);
//   const [searchTerm, setStearchTerm] = useState("");
//   const [sortOption, setSortOption] = useState("rating");
//   const [favourites, setFavorites] = useState([]);
//   const [page, setPage] = useState(1);

//   return <>Movie Dashboard</>;
// };

export default MovieDashboard;
