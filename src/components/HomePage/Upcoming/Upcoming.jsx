import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Upcoming.css";
import CardList from "../../CardList/CardList";
import { getPopulars, getUpcomings } from "../../../api/movieApi";
import Dropdown from "../../Dropdown/Dropdown";
import { IoMdArrowForward } from "react-icons/io";
import useIntersectionObserver from "../../../hooks/useIntersectionObserver";
import Loading from "../../Loading/Loading";
const Upcoming = () => {
  const [upcoming, setUpcoming] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  const getData = async () => {
    setIsLoading(true);

    try {
      const result = await getUpcomings();
      setUpcoming(result.results);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const titleTemplate = (titleRef) => {
    return (
      <div ref={titleRef} className="title">
        <p>{`UPCOMING`}</p>
      </div>
    );
  };
  const titleTopTemplate = (titleRef) => {
    return (
      <div ref={titleRef} className="header-title">
        <p>{`Upcoming`}</p>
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
    <div id="upcoming">
      {isLoading ? (
        <Loading />
      ) : (
        <CardList
          itemConfig={{
            hasEmptySpace: true,
            lastItemTemplate: lastItemTemplate,
          }}
          headerConfig={{
            title: titleTemplate,
            titleTop: titleTopTemplate,
          }}
        >
          <UpcomingList upcomings={upcoming} />
        </CardList>
      )}
    </div>
  );
};

export default Upcoming;

const UpcomingList = ({ upcomings }) => {
  const [intersectingElements, setObserverRef] = useIntersectionObserver({});

  return (
    <>
      {upcomings?.map((movie, index) => {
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
