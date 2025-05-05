import React from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";
import { BACKDROP_URL, POSTER_URL } from "../../api/baseApi";
import Rate from "../Rate/Rate";

function MovieCard({ movie }) {
  return (
    <div id="movie_card">
      <Link className="movie_card" to={`/movie/detail/${movie.id}`}>
        <img
          src={`${BACKDROP_URL}${movie.backdrop_path}`}
          alt={movie.title}
          className="movie_card_img"
        />
        <div className="movie_info_container">
          <div className="movie_info">
            <h2>{movie.title || movie.original_name}</h2>
            <Rate value={movie.vote_average} />
            {/* <p>{movie.overview}</p> */}
          </div>
        </div>
      </Link>
    </div>
  );
}

export default MovieCard;
