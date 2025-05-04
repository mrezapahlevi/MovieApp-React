/* eslint react/prop-types: 0 */

import { useEffect, useRef, useState } from "react";
import "./CardList.css";
import { IoMdArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import useDeviceType from "../../hooks/useDeviceType";

function CardList({ children, itemConfig = {}, headerConfig = {} }) {
  const { dropdownTemplate, title, titleTop } = headerConfig;
  const { hasEmptySpace, lastItemTemplate } = itemConfig;
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const scrollRef = useRef(null);
  const isMobile = useDeviceType();
  const titleRef = useRef(null);
  const titleTopRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const handleWheel = (e) => {
        const atLeft = container.scrollLeft === 0;
        const atRight =
          Math.ceil(container.scrollLeft + container.clientWidth) >=
          container.scrollWidth;

        console.log(atRight);

        // Jika belum mentok kiri/kanan, gunakan scroll horizontal
        if (!atLeft && !atRight) {
          e.preventDefault();
          container.scrollLeft += e.deltaY;
        } else if ((atLeft && e.deltaY < 0) || (atRight && e.deltaY > 0)) {
          // Sudah mentok dan user mau scroll ke arah luar -> biarkan scroll vertikal
          // Jadi tidak ada preventDefault di sini
        } else {
          // Masih bisa scroll ke arah sebaliknya
          e.preventDefault();
          container.scrollLeft += e.deltaY;
        }
      };

      container.addEventListener("wheel", handleWheel, {
        passive: false,
      });

      return () => {
        container.removeEventListener("wheel", handleWheel);
      };
    }
  }, []);

  const handleMouseDown = (e) => {
    console.log(e);

    // query selector from e

    setIsDragging(true);
    setStartX(e.clientX);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    scrollRef.current.classList.add("dragging");

    const distance = e.clientX - startX;
    scrollRef.current.scrollLeft = scrollLeft - distance;
  };

  const handleMouseUp = (e) => {
    if (isDragging) {
      scrollRef.current.classList.remove("dragging");
    }
    setIsDragging(false);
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

  useEffect(() => {
    if (titleTopRef.current) {
      if (isMobile) {
        titleTopRef.current.style.transform = `scale(1)`;
        titleTopRef.current.style.transform = `translateY(0)`;
      }
    }
  }, [isMobile]);

  const handleScroll = () => {
    const scrollPosition = scrollRef.current.scrollLeft;
    if (window.innerWidth <= 600) {
      return; // Fungsi berhenti jika lebar layar <= 600px
    }
    // const title = document.getElementById("title");
    if (titleRef.current && titleTopRef.current && !isMobile) {
      //   const opacity = Math.max(0, 1 - scrollPosition / 200);
      //   title.style.opacity = opacity;

      const scale = Math.max(0, 1 - scrollPosition / 200);
      titleRef.current.style.transform = `scale(${scale})`;

      const opacity = Math.min(1, scrollPosition / 200);
      titleTopRef.current.style.transform = `scale(${opacity})`;
    }
  };

  const titleElement = typeof title === "function" ? title(titleRef) : title;
  return (
    <>
      <div className="card-header">
        {/* <p className="header-title" ref={titleTopRef}>
          {title}
        </p> */}
        {titleTop && titleTop(titleTopRef)}
        {dropdownTemplate && dropdownTemplate()}
      </div>
      <div
        id="card-list"
        className="card-list"
        // style={{ height: `${height ? height + "px" : "350px"}` }}
      >
        {!isMobile && titleElement && titleElement}
        <div
          className={`scroll-container`}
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
            {hasEmptySpace && !isMobile && <div className="movie-card"></div>}

            {children}
            <div className="scroll-view">
              {lastItemTemplate && lastItemTemplate()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CardList;
