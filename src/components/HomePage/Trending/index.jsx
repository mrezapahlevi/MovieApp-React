import React, { useEffect, useState } from "react";
import Toggle from "../../Toggle/Toggle";
import "./style.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { getTrending } from "../../../api/movieApi";
import MovieCard from "../../MovieCard/MovieCard";

function Trending() {
  const [data, setData] = useState([]);
  const [toggleActive, setToggleActive] = useState("day");
  const [firstLoad, setFirstLoad] = useState(true);
  const toggles = [
    { id: "day", label: "Today" },
    { id: "week", label: "This Week" },
  ];

  const getData = async () => {
    const params = {
      type: toggleActive,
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
  }, [toggleActive]);

  useEffect(() => {
    getData();
  }, []);
  return (
    <div id="trending">
      <div id className="trending">
        <h3>🔥 Trending</h3>
        <Toggle
          toggles={toggles}
          toggleActive={toggleActive}
          handleChangeTonggle={setToggleActive}
        />
      </div>
      <Swiper
        slidesPerView={2}
        spaceBetween={90}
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
            slidesPerView: 4, // Untuk layar > 640px, tampilkan 2 slides
          },
          768: {
            slidesPerView: 5, // Untuk layar > 768px, tampilkan 3 slides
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
