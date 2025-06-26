import React, { useEffect, useState } from "react";
import "./Movies.css";
import Layout from "../../components/Layout";
import { getDiscover, getNowPlaying, getTrending } from "../../api/movieApi";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import MovieItems from "../../components/MovieItems";

function Movies() {
  const { type, page, genre } = useParams();
  const [movies, setMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(parseInt(page) || 1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [intersectingElements, setObserverRef] = useIntersectionObserver({});
  const defaultQuery = {
    include_adult: true,
    include_video: false,
    language: "en-US",
    sort_by: "popularity.desc",
  };
  // const { data } = location.state || {};
  const [query, setQuery] = useState({
    ...defaultQuery,
    page: currentPage,
    // ...data,
    with_genres: genre || null,
  });
  const navigate = useNavigate();

  console.log("query", query);

  const getData = async () => {
    setLoading(true);
    try {
      const result = await getDiscover({
        type: type,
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
  }, [currentPage, type, query]);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
    navigate(`/${type}/${currentPage - 1}`);
    setQuery((prev) => ({ ...prev, page: currentPage - 1 }));
  };

  const handleNextPage = () => {
    // navigate(`/${type}/${currentPage + 1}`);
    setCurrentPage(currentPage + 1);
    setQuery((prev) => ({ ...prev, page: currentPage + 1 }));
    if (genre) {
      navigate(`/${type}/${currentPage + 1}/genre/${genre}`);
    } else {
      navigate(`/${type}/${currentPage + 1}`);
    }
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

export default Movies;
