import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Popular.css";
import CardList from "../../CardList/CardList";
import { getPopulars } from "../../../api/movieApi";
import Dropdown from "../../Dropdown/Dropdown";
import { IoMdArrowForward } from "react-icons/io";
import useIntersectionObserver from "../../../hooks/useIntersectionObserver";
const Popular = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedValueDropdown, setSelectedValueDropdown] = useState({
    value: "movie",
    label: "Movies",
  });

  const navigate = useNavigate();

  const itemsDropdown = [
    { value: "movie", label: "Movies" },
    { value: "tv", label: "TV Shows" },
  ];

  const getData = async () => {
    setLoading(true);
    const params = {
      type: selectedValueDropdown.value,
    };
    try {
      const result = await getPopulars(params);
      setMovies(result.results);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [selectedValueDropdown]);

  if (loading) {
    return <div className="loading">Loading popular movies</div>;
  }

  const dropdownTemplate = () => {
    return (
      <Dropdown
        items={itemsDropdown}
        dropdownActive={selectedValueDropdown}
        onSelect={setSelectedValueDropdown}
      />
    );
  };

  const titleTemplate = (titleRef) => {
    return (
      <div ref={titleRef} className="title">
        <p>{`Popular On ${selectedValueDropdown.label}`}</p>
      </div>
    );
  };
  const titleTopTemplate = (titleRef) => {
    return (
      <div ref={titleRef} className="header-title">
        <p>{`Popular On ${selectedValueDropdown.label}`}</p>
      </div>
    );
  };

  const lastItemTemplate = () => {
    return (
      <div className="view-all" onClick={() => navigate("/movie")}>
        <IoMdArrowForward size={25} />
        <p>View All</p>
      </div>
    );
  };

  return (
    <div id="popular">
      <CardList
        itemConfig={{
          hasEmptySpace: true,
          lastItemTemplate: lastItemTemplate,
        }}
        headerConfig={{
          dropdownTemplate: dropdownTemplate,
          title: titleTemplate,
          titleTop: titleTopTemplate,
        }}
      >
        <PopularList movies={movies} />
      </CardList>
    </div>
  );
};

export default Popular;

const PopularList = ({ movies }) => {
  const [intersectingElements, setObserverRef] = useIntersectionObserver({});

  return (
    <>
      {movies?.map((movie, index) => {
        const popularId = `popular-item-${movie.id}`;
        return (
          <Link
            id={popularId}
            ref={setObserverRef(index)}
            to={`/movie/detail/${movie.id}`}
            key={movie.id}
            className={`movie-card ${
              intersectingElements[popularId] ? "active" : ""
            }`}
            draggable={false}
          >
            <div className="movie-poster">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                draggable={false}
              />
              <div className="movie-overlay">
                <div className="movie-info">
                  <h3 className="movie-title">
                    {movie.title || movie.original_name}
                  </h3>
                  <div className="movie-meta">
                    <span className="vote-average">
                      ⭐ {movie.vote_average.toFixed(1)}
                    </span>
                    <span className="release-year">
                      {new Date(movie.release_date).getFullYear() || ""}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </>
  );
};
