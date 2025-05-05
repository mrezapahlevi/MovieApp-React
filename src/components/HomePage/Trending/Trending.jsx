import React, { useEffect, useState } from "react";
import Toggle from "../../Toggle/Toggle";
import "./Trending.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { getTrending } from "../../../api/movieApi";
import Dropdown from "../../Dropdown/Dropdown";
import { BACKDROP_URL } from "../../../api/baseApi";
import Rate from "../../Rate/Rate";
import { Link } from "react-router-dom";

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
        <h3>Trending</h3>
        <div className="trending-header">
          <Dropdown items={itemsDropdown} onSelect={setdropdownActive} />
          <Toggle
            toggles={toggles}
            toggleActive={toggleActive}
            handleChangeTonggle={setToggleActive}
          />
        </div>
      </div>
      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
        style={{
          padding: "0 4rem",
        }}
        breakpoints={{
          640: {
            slidesPerView: 2, // Untuk layar > 640px, tampilkan 2 slides
          },
          768: {
            slidesPerView: 2, // Untuk layar > 768px, tampilkan 3 slides
          },
          1024: {
            slidesPerView: 4, // Untuk layar > 1024px, tampilkan 4 slides
          },
        }}
      >
        {data?.map((movie, index) => (
          <SwiperSlide key={index}>
            <div className="trending_card">
              <TrendingItem movie={movie} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

const TrendingItem = ({ movie }) => {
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
};

export default Trending;
