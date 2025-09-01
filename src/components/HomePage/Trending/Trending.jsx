import React, { useEffect, useState } from "react";
import Toggle from "../../Toggle/Toggle";
import "./Trending.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { getTrending } from "../../../api/movieApi";
import Dropdown from "../../Dropdown/Dropdown";
import { BACKDROP_URL, POSTER_URL } from "../../../api/baseApi";
import Rate from "../../Rate/Rate";
import { Link } from "react-router-dom";
import CardList from "../../CardList/CardList";

function Trending() {
  const [data, setData] = useState([]);
  const [toggleActive, setToggleActive] = useState("day");
  const [dropdownActive, setdropdownActive] = useState("movie");
  const [firstLoad, setFirstLoad] = useState(true);
  const [loading, setLoading] = useState(true);
  const toggles = [
    { id: "day", label: "Today" },
    { id: "week", label: "This Week" },
  ];

  const itemsDropdown = [
    { value: "movie", label: "Movies" },
    { value: "tv", label: "TV Shows" },
  ];
  const getData = async () => {
    const params = {
      type: dropdownActive,
      time: toggleActive,
    };
    setLoading(true);
    try {
      const result = await getTrending(params);
      setData(result.results);
      console.log("trending", result);
      if (firstLoad) {
        setFirstLoad(false);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!firstLoad) {
      getData();
    }
  }, [toggleActive, dropdownActive]);

  useEffect(() => {
    getData();
  }, []);

  if (loading) {
    return <div className="loading">Loading Trending</div>;
  }
  return (
    <div id="trending">
      <div className="trending">
        <h3>Trending Now</h3>
        <div className="trending-header">
          <Dropdown items={itemsDropdown} onSelect={setdropdownActive} />
          <Toggle
            toggles={toggles}
            toggleActive={toggleActive}
            handleChangeTonggle={setToggleActive}
          />
        </div>
      </div>
      <CardList>
        {data?.map((movie) => (
          <div className="trending_card">
            <TrendingItem movie={movie} />
          </div>
        ))}
      </CardList>
    </div>
  );
}

const TrendingItem = ({ movie }) => {
  return (
    <div id="trending_card">
      <Link className="movie_card" to={`/movie/detail/${movie.id}`}>
        <img
          src={`${POSTER_URL}${movie.poster_path}`}
          alt={movie.title}
          className="movie_card_img"
        />
      </Link>
      <div className="movie_info_container">
        <div className="movie_info">
          <h2>{movie.title || movie.original_name}</h2>
          <Rate value={movie.vote_average} />
          {/* <p>{movie.overview}</p> */}
        </div>
      </div>
    </div>
  );
};

export default Trending;
