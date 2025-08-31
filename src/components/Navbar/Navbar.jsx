import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { useLocation, useNavigate } from "react-router-dom";
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return (
      localStorage.getItem("darkMode") === "true" ||
      (window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    );
  });
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const genres = [
    {
      id: "movie",
      name: "Movies",
    },
    {
      id: "tv",
      name: "TV Shows",
    },
  ];

  const handleScroll = () => {
    setIsScrolled(window.scrollY > 0);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!searchText.trim()) return;

    const timeout = setTimeout(() => {
      if (!location.pathname !== "/search") {
        navigate(`/search?q=${encodeURIComponent(searchText)}`);
      } else {
        navigate(`/search?q=${encodeURIComponent(searchText)}`, {
          replace: true,
        });
      }
    }, 600);

    return () => clearTimeout(timeout);
  }, [searchText]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("darkMode", "false");
    }
  }, [darkMode]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    console.log(!isMenuOpen);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (isMobile) setIsMenuOpen(false);
  };

  return (
    <div id="navbar">
      <nav
        className={`navbar ${
          isScrolled ? "navbar-visible scrolled" : "navbar-hidden"
        }`}
      >
        <div className="navbar-container">
          {/* Logo Netflix */}

          {isMobile ? (
            <div className="hamburger-menu" onClick={toggleMenu}>
              <div className="hamburger-line"></div>
              <div className="hamburger-line"></div>
              <div className="hamburger-line"></div>
            </div>
          ) : (
            <div
              className="navbar-logo"
              style={{ color: isHome || darkMode ? "white" : "black" }}
              onClick={() => navigate("/")}
            >
              MovieApp
            </div>
          )}

          {/* Mobile Menu */}
          {isMobile && (
            <>
              <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
                <div className="mobile-menu-content">
                  <div className="mobile-menu-header">
                    <div className="navbar-logo" onClick={() => navigate("/")}>
                      MovieApp
                    </div>
                  </div>

                  <div className="mobile-menu-items">
                    <div
                      className="mobile-menu-item"
                      onClick={() => {
                        navigate("/movie/1");
                        setIsMenuOpen(false);
                      }}
                    >
                      <span>Movies</span>
                    </div>

                    <div
                      className="mobile-menu-item"
                      onClick={() => {
                        navigate("/tv/1");
                        setIsMenuOpen(false);
                      }}
                    >
                      <span>TV Shows</span>
                    </div>
                  </div>

                  <div className="mobile-menu-footer">
                    <div className="dark-mode-toggle">
                      <span className="label-text">Dark Mode</span>
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={darkMode}
                          onChange={toggleDarkMode}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              {isMenuOpen && (
                <div className="mobile-menu-overlay" onClick={toggleMenu}></div>
              )}
            </>
          )}

          {/* Menu Kategori */}
          <div
            className="navbar-menu"
            style={{ color: isHome || darkMode ? "white" : "black" }}
          >
            <div
              className="menu-item"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <span>Browse by Genre</span>
              <svg viewBox="0 0 24 24" fill="white">
                <path d="M7 10l5 5 5-5z" />
              </svg>

              {showDropdown && (
                <div className="dropdown-menu">
                  {genres.map((genre) => (
                    <div
                      key={genre.id}
                      className="dropdown-item"
                      onClick={() => navigate(`/genre/${genre.id}`)}
                    >
                      {genre.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="menu-item" onClick={() => navigate("/movie/1")}>
              <span>Movies</span>
            </div>

            <div className="menu-item" onClick={() => navigate("/tv/1")}>
              <span>TV Shows</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="navbar-search">
            <svg viewBox="0 0 24 24" fill="white">
              <path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 001.48-5.34c-.47-2.78-2.79-5-5.59-5.34a6.505 6.505 0 00-7.27 7.27c.34 2.8 2.56 5.12 5.34 5.59a6.5 6.5 0 005.34-1.48l.27.28v.79l4.25 4.25c.41.41 1.08.41 1.49 0 .41-.41.41-1.08 0-1.49L15.5 14zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
            <input
              type="text"
              placeholder={`${searchText ? searchText : "Search Movies"}`}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          {/* DarkMode */}

          <div className="dark-mode-toggle desktop">
            <div className="dark-mode-icon">
              {darkMode ? (
                <img src="/images/moon.png" />
              ) : (
                <img src="/images/sun.png" />
              )}
            </div>

            <label className="switch">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={toggleDarkMode}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
