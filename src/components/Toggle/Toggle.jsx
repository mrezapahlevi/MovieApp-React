import React from "react";
import "./Toggle.css";

function Toggle({ toggles, toggleActive, handleChangeTonggle }) {
  return (
    <div className="toggle">
      {toggles.map((toggle, index) => (
        <div
          key={index}
          className={`toggle_button ${
            toggleActive === toggle.id ? "active" : ""
          }`}
          onClick={() => handleChangeTonggle(toggle.id)}
          tabIndex={index}
          role="button"
        >
          {toggle.label}
        </div>
      ))}
    </div>
  );
}

export default Toggle;
