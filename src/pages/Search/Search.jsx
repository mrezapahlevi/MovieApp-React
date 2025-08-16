import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import "./Search.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getSearch } from "../../api/movieApi";
import MovieItems from "../../components/MovieItems/MovieItems";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

const TABS = [
  "movie",
  "tv",
  "person",
  "multi",
  "collection",
  "company",
  "keyword",
];

function Search() {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [activeTab, setActiveTab] = useState("movie");
  const [intersectingElements, setObserverRef] = useIntersectionObserver({});

  const query = searchParams.get("q");
  const navigate = useNavigate();

  const getData = async () => {
    const params = {
      type: activeTab,
      time: "day",
    };
    //   setLoading(true);
    setResults([]);
    try {
      const result = await getSearch(params, query);
      console.log(result);
      const sorted = result.results;
      setResults(sorted);
      // setTotalPages(result.total_pages);
      console.log(result);
      const element = document.querySelector(".movies-header");
      element.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
      console.log(error);
    } finally {
      // setLoading(false);
    }
  };
  useEffect(() => {
    getData();
  }, [activeTab, query]);

  return (
    <Layout title="Search">
      <div id="search">
        <h2>Hasil Pencarian: {query}</h2>

        <div>
          <div className="tabs">
            {TABS.map((tab) => (
              <button
                key={tab}
                className={`${tab === activeTab ? "active" : ""} tab-button`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="search-list">
            {results.map((movie, index) => {
              const card = `search-card-${movie.id}`;
              return (
                <div
                  key={movie.id}
                  id={card}
                  ref={setObserverRef(index)}
                  className={`recommendation-card ${
                    intersectingElements[card] ? "active" : ""
                  }`}
                  style={{
                    animationDelay: `${index / 10 + 0.3}s`,
                  }}
                  onClick={() => navigate(`/movie/detail/${movie.id}`)}
                >
                  <MovieItems movie={movie} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Search;
