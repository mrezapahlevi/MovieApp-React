import React from "react";
import "./MovieItems.css";

function MovieItems({ movie }) {
  return (
    <>
      <div className="movie-img">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
            alt={movie.title}
          />
        ) : (
          <div className="poster-placeholder">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4 5a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V7a2 2 0 00-2-2H4zm0 12h16V7H4v10z"
                clipRule="evenodd"
              />
              <path d="M8 9a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H9a1 1 0 01-1-1V9z" />
            </svg>
          </div>
        )}
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.name || movie.title}</h3>
        <div className="movie-meta">
          <span className="release-year">
            {movie.first_air_date || movie.release_date
              ? new Date(
                  movie.first_air_date || movie.release_date
                ).getFullYear()
              : "N/A"}
          </span>
          <span className="vote-average">
            ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
          </span>
        </div>
      </div>
    </>
  );
}

export default MovieItems;
