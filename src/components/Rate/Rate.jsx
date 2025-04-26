import React from "react";
import "./style.css";
import { FaRegStar, FaStar } from "react-icons/fa";
function Rate({ value = 0 }) {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (i <= value) {
      stars.push(<FaStar key={i} color="#f5c518" className="star" />);
    } else {
      stars.push(<FaRegStar key={i} className="star half" />);
    }
  }
  return <div className="star-container">{stars}</div>;
}

export default Rate;
