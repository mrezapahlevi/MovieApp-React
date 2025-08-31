import React, { useEffect, useState } from "react";
import "./Movies.css";
import Layout from "../../components/Layout";
import { getDiscover } from "../../api/movieApi";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";
import { useNavigate, useParams } from "react-router-dom";
import MovieItems from "../../components/MovieItems/MovieItems";
import Pagination from "../../components/Pagination/Pagination";

function Movies() {
  const { type, page, genre } = useParams();
  const [movies, setMovies] = useState([]);
  const currentPage = parseInt(page) || 1;
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [intersectingElements, setObserverRef] = useIntersectionObserver({});
  const defaultQuery = {
    include_adult: true,
    include_video: false,
    language: "en-US",
    sort_by: "popularity.desc",
  };
  const [query, setQuery] = useState({
    ...defaultQuery,
    page: page,
    with_genres: parseInt(genre) || null,
  });
  const navigate = useNavigate();

  const getData = async () => {
    let fetchType = "all";

    if (type === "movie") fetchType = "movie";
    else if (type === "tv") fetchType = "tv";
    else fetchType = "all";

    const params = {
      type: fetchType,
      time: "day",
    };
    setLoading(true);
    setMovies([]);
    try {
      const result = await getDiscover(params, query);
      const sorted = result.results;
      setMovies(sorted);
      setTotalPages(result.total_pages);
      console.log(result);
      const element = document.querySelector(".movies-header");
      element.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getData();
  }, [type, query, page]);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      navigate(`/${type}/${currentPage - 1}`);
      setQuery((prev) => ({ ...prev, page: currentPage - 1 }));
    }
  };

  const handleNextPage = () => {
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
          <h2 className="movies-header-title">{type.toUpperCase()}</h2>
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
                  animationDelay: `${index / 100 + 0.3}s`,
                }}
                onClick={() => navigate(`/${type}/detail/${movie.id}`)}
              >
                <MovieItems movie={movie} />
              </div>
            );
          })}
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          handlePrevPage={handlePrevPage}
          handleNextPage={handleNextPage}
        />
      </div>
    </Layout>
  );
}

export default Movies;
