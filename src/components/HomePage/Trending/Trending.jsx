import React, { useEffect, useState } from "react";
import Toggle from "../../Toggle/Toggle";
import "./Trending.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { getTrending } from "../../../api/movieApi";
import MovieCard from "../../MovieCard/MovieCard";
import Dropdown from "../../Dropdown/Dropdown";

function Trending() {
  const [data, setData] = useState([]);
  const [toggleActive, setToggleActive] = useState("day");
  const [dropdownActive, setdropdownActive] = useState("movie");
  const [firstLoad, setFirstLoad] = useState(true);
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
    try {
      const result = await getTrending(params);
      setData(result.results);
      console.log("trending", result);
      if (firstLoad) {
        setFirstLoad(false);
      }
    } catch (error) {
      console.log(error);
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
  return (
    <div id="trending">
      <div id className="trending">
        <h3>🔥 Trending</h3>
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
              <MovieCard movie={movie} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Trending;
