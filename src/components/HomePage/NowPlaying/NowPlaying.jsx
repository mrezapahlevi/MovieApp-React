import React, { useEffect, useRef, useState } from "react";
import { getNowPlaying } from "../../../api/movieApi";
import { Controller, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { BACKDROP_URL } from "../../../api/baseApi";
import "./NowPlaying.css";
import { Link, useNavigate } from "react-router-dom";
import Rate from "../../Rate/Rate";
function NowPlaying() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const mainSwiperRef = useRef(null);
  const navSwiperRef = useRef(null);
  const interleaveOffset = 0.5;

  useEffect(() => {
    if (
      mainSwiperRef.current &&
      navSwiperRef.current &&
      mainSwiperRef.current.controller &&
      navSwiperRef.current.controller
    ) {
      mainSwiperRef.current.controller.control = navSwiperRef.current;
      navSwiperRef.current.controller.control = mainSwiperRef.current;
    }
  }, []);

  const getData = async () => {
    try {
      const result = await getNowPlaying();
      const sorted = result.results;
      setData(sorted);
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
      <Swiper
        className="swiper-container"
        pagination={true}
        modules={[Pagination, Controller]}
        onSlideChangeTransitionEnd={(swiper) => {}}
        onProgress={(swiper) => {
          swiper.slides.forEach((slide) => {
            const slideProgress = slide.progress;
            const innerOffset = swiper.width * interleaveOffset;
            const innerTranslate = slideProgress * innerOffset;
            const bg = slide.querySelector(".slide-bgimg");

            if (bg) bg.style.transform = `translateX(${innerTranslate}px)`;
          });
        }}
        onTouchStart={(swiper) => {
          swiper.slides.forEach((slide) => {
            slide.style.transition = "";
          });
        }}
        onSetTransition={(swiper, speed) => {
          swiper.slides.forEach((slide) => {
            slide.style.transition = `${speed}ms`;
            const bg = slide.querySelector(".slide-bgimg");
            if (bg) bg.style.transition = `${speed}ms`;
          });
        }}
        watchSlidesProgress
        grabCursor
        loopAdditionalSlides={10}
        onSwiper={(swiper) => (mainSwiperRef.current = swiper)}
      >
        {data?.map((movie) => {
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
              <figure
                className="slide-bgimg"
                style={{
                  backgroundImage: `url(${BACKDROP_URL}${backdrop_path})`,
                }}
              >
                <img
                  src={`${BACKDROP_URL}${backdrop_path}`}
                  alt={title}
                  className="entity-img"
                />
              </figure>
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
                  <button
                    onClick={() => {
                      navigate(
                        `/${first_air_date ? "tv" : "movie"}/detail/${id}`
                      );
                    }}
                    className="movie_button"
                  >
                    Lihat Selengkapnya
                  </button>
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
