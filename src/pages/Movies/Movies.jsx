import React, { useEffect, useState } from "react";
import "./Movies.css";
import Layout from "../../components/Layout";
import { getDiscover, getNowPlaying, getTrending } from "../../api/movieApi";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";
import { useNavigate, useParams } from "react-router-dom";

function Movies() {
  const { page } = useParams();
  const [movies, setMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(parseInt(page) || 1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [intersectingElements, setObserverRef] = useIntersectionObserver({});
  const [query, setQuery] = useState({
    include_adult: true,
    include_video: false,
    language: "en-US",
    page: 1,
    sort_by: "popularity.desc",
  });
  const navigate = useNavigate();

  const getData = async () => {
    setLoading(true);
    try {
      const result = await getDiscover({
        type: "movie",
        query,
      });
      const sorted = result.results;
      setMovies(sorted);
      setTotalPages(result.total_pages);
      console.log(result);
      const element = document.querySelector(".movies-header");
      element.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
      console.log(error);
      // setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // setMovies(mockMovies.results);
    // setTotalPages(mockMovies.total_pages);
    getData();
  }, [currentPage]);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
    navigate(`/movies/${currentPage - 1}`);
  };

  const handleNextPage = () => {
    // if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    setCurrentPage(currentPage + 1);
    navigate(`/movies/${currentPage + 1}`);
  };

  return (
    <Layout title={"Movies"}>
      <div id="movies" className="movies">
        <div className="movies-header">
          <h2 className="movies-header-title">Movies List</h2>
        </div>
        {loading && <div className="loading">Loading Movies...</div>}

        <div className="movies-list">
          {movies.map((movie, index) => {
            const card = `movie-card-${movie.id}`;
            return (
              <div
                key={movie.id}
                id={card}
                ref={setObserverRef(index)}
                className={`recommendation-card ${
                  intersectingElements[card] ? "active" : ""
                }`}
                style={{
                  animationDelay: `${index / 10 + 0.3}s`,
                }}
                onClick={() => navigate(`/movie/detail/${movie.id}`)}
              >
                <MovieItems movie={movie} />
              </div>
            );
          })}
        </div>
        <div className="pagination">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="pagination-button"
          >
            <svg viewBox="0 0 24 24" fill="white">
              <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z" />
            </svg>
          </button>
          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="pagination-button"
          >
            <svg viewBox="0 0 24 24" fill="white">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
            </svg>
          </button>
        </div>
      </div>
    </Layout>
  );
}

const MovieItems = ({ movie }) => {
  return (
    <>
      <div className="movie-poster">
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
        <h3 className="movie-title">{movie.name}</h3>
        <div className="movie-meta">
          <span className="release-year">
            {movie.first_air_date
              ? new Date(movie.first_air_date).getFullYear()
              : "N/A"}
          </span>
          <span className="vote-average">
            ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
          </span>
        </div>
      </div>
    </>
  );
};

export default Movies;
