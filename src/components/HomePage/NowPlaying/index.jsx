import React, { useEffect, useState } from "react";
import { getNowPlaying } from "../../../api/movieApi";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { BACKDROP_URL } from "../../../api/baseApi";
import "./style.css";
import { Link } from "react-router-dom";
import Rate from "../../Rate/Rate";
import useIntersectionObserver from "../../../hooks/useIntersectionObserver";
function NowPlaying() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const getData = async () => {
    try {
      const result = await getNowPlaying();
      const sorted = result.results.sort(
        (a, b) => b.overview.length - a.overview.length
      );
      setData(sorted);
      console.log(result);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setError(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <div id="now_playing" className="fade_in now_playing">
      <Swiper className="mySwiper" pagination={true} modules={[Pagination]}>
        {data?.map((movie, index) => {
          const {
            id,
            title,
            overview,
            backdrop_path,
            vote_average,
            first_air_date,
          } = movie;
          return (
            <SwiperSlide key={id}>
              <div className="movie_card">
                <img src={BACKDROP_URL + backdrop_path} alt={title} />
              </div>
              <div className="movie_info_container">
                <div className="movie_info">
                  <Link
                    to={`/${first_air_date ? "tv" : "movie"}/detail/${id}`}
                    className={`movie_title`}
                  >
                    {title}
                  </Link>
                  <div className="movie_rate">
                    <Rate value={vote_average / 2} />
                  </div>
                  <div className="movie_overview">{overview}</div>
                  <button className="movie_button">Lihat Selengkapnya</button>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}

export default NowPlaying;
