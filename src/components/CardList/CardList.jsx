/* eslint react/prop-types: 0 */

import { useEffect, useRef, useState } from "react";
import "./CardList.css";
import { IoMdArrowForward } from "react-icons/io";

function CardList({ children, title }) {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const scrollRef = useRef(null);
  const titleRef = useRef(null);
  const titleTopRef = useRef(null);
  useEffect(() => {
    const movie = scrollRef.current.querySelectorAll(".movie-card");
    const handleClick = (ev) => {
      ev.preventDefault();
    };

    // Jika isDragging true, tambahkan event listener
    if (isDragging) {
      for (let i = 0; i < movie.length; i++) {
        const element = movie[i];
        element.addEventListener("click", handleClick);
      }
    } else {
      // Jika isDragging false, hapus semua event listener
      for (let i = 0; i < movie.length; i++) {
        const element = movie[i];
        element.removeEventListener("click", handleClick);
      }
    }

    // Cleanup function to remove event listeners when component unmounts
    return () => {
      for (let i = 0; i < movie.length; i++) {
        const element = movie[i];
        element.removeEventListener("click", handleClick);
      }
    };
  }, [isDragging]); // Dependency on isDragging

  const handleMouseDown = (e) => {
    console.log(e);

    // query selector from e

    setIsDragging(true);
    setStartX(e.clientX);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const distance = e.clientX - startX;
    scrollRef.current.scrollLeft = scrollLeft - distance;
  };

  const handleMouseUp = (e) => {
    setIsDragging(false);
    if (!isDragging) {
      e.preventDefault();
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    console.log(e);
    e.preventDefault();
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const distance = e.touches[0].clientX - startX;
    scrollRef.current.scrollLeft = scrollLeft - distance;
  };

  const handleTouchEnd = (e) => {
    setIsDragging(false);
    if (!isDragging) {
      e.preventDefault();
    }
  };

  const handleTouchCancel = () => {
    setIsDragging(false);
  };

  const handleScroll = () => {
    const scrollPosition = scrollRef.current.scrollLeft;
    if (window.innerWidth <= 600) {
      return; // Fungsi berhenti jika lebar layar <= 600px
    }
    // const title = document.getElementById("title");
    if (titleRef.current) {
      //   const opacity = Math.max(0, 1 - scrollPosition / 200);
      //   title.style.opacity = opacity;

      const scale = Math.max(0, 1 - scrollPosition / 200);
      titleRef.current.style.transform = `scale(${scale})`;

      // const opacity = Math.min(1, scrollPosition / 200);
      // titleTopRef.current.style.opacity = opacity;
      // console.log(titleTopRef.current.style);
    }
  };
  return (
    <>
      <p className="title-top" ref={titleTopRef}>
        {title}
      </p>
      <div
        id="card-list"
        className="card-list"
        // style={{ height: `${height ? height + "px" : "350px"}` }}
      >
        {title && (
          <div ref={titleRef} id="title" className="title">
            <p>{title.toUpperCase()}</p>
          </div>
        )}
        <div
          className="scroll-container"
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchCancel}
          onScroll={handleScroll}
          style={{ cursor: `${isDragging ? "grabbing" : "grab"}` }}
        >
          <div className="scroll-content">
            {children}
            <div className="scroll-view">
              <IoMdArrowForward size={25} />
              <p>View All</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CardList;
