import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import MovieCard from "./MovieCard";
import { GET_MOVIES } from "../../backend/queries";

const Options = ["movieName", "duration", "releaseDate", "averageRating"];

const MoviesDeck = () => {
  const [sortType, setSortType] = useState(() => {
    const savedSortType = getCookie("sortType");
    return Options.includes(savedSortType) ? savedSortType : "movieName";
  });
  const { data, previousData, loading, error } = useQuery(GET_MOVIES, {
    variables: { type: sortType },
    fetchPolicy: "network-only",
    notifyOnNetworkStatusChange: true,
  });
  const movies =
    data?.getAllSortedMovies ?? previousData?.getAllSortedMovies ?? [];

  const onChange = (event) => {
    const selectedSortType = event.target.value;
    setSortType(selectedSortType);
    setCookie("sortType", selectedSortType, 30);
  };

  function setCookie(cName, cValue, expDays) {
    const date = new Date();
    date.setTime(date.getTime() + expDays * 24 * 60 * 60 * 1000);
    document.cookie = `${cName}=${encodeURIComponent(cValue)}; expires=${date.toUTCString()}; path=/`;
  }

  function getCookie(cName) {
    const prefix = `${cName}=`;
    const cookie = document.cookie
      .split("; ")
      .find((value) => value.startsWith(prefix));
    return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : undefined;
  }

  return (
    <div className="container mx-auto min-h-screen">
      <div className="block relative w-64">
        <label
          className="block text-gray-700 text-sm font-bold mb-2"
          htmlFor="grid-state"
        >
          Sort:
        </label>
        <select
          onChange={onChange}
          value={sortType}
          className="block appearance-none w-full bg-gray-200 border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
          id="grid-state"
        >
          {Options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <p className="badge bg-blue-400 text-white rounded px-1 text-sm font-bold my-2">
          Default sort type: {sortType}
        </p>
        <div className="pointer-events-none absolute inset-y-2 right-0 flex items-center px-2 text-gray-700">
          <svg
            className="fill-current h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
          >
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>

      {loading && (
        <div
          className="flex items-center justify-center gap-3 py-6"
          role="status"
          aria-label="Loading movies"
        >
          <div
            className="loader h-10 w-10 rounded-full border-4 border-gray-200"
            aria-hidden="true"
          />
          <span>Loading movies...</span>
        </div>
      )}

      {error && (
        <p className="text-red-700" role="alert">
          Could not load movies: {error.message}
        </p>
      )}

      {!loading && !error && movies.length === 0 && (
        <div
          className="bg-green-100 border-t-4 border-green-500 rounded-b text-green-900 px-4 py-3 shadow-md"
          role="alert"
        >
          <p className="font-bold">No movies to show</p>
          <p className="text-sm">
            You can add a movie here{" "}
            <Link to="/addMovie" className="font-bold hover:underline">
              Add movie
            </Link>
          </p>
        </div>
      )}

      <div aria-busy={loading}>
        {movies.map((movie) => (
          <div className="inline-block px-2" key={movie.id}>
            <MovieCard
              name={movie.movieName}
              averageRating={movie.averageRating}
              releaseDate={movie.releaseDate}
              id={movie.id}
              durarion={movie.duration}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoviesDeck;
