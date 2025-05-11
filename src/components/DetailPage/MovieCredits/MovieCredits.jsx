import { useEffect, useState } from "react";
import "./MovieCredits.css";
import { getCredits } from "../../../api/movieApi";
const MovieCredits = ({ params }) => {
  const { type, id } = params;
  const [activeTab, setActiveTab] = useState("cast");
  const [visibleItems, setVisibleItems] = useState(10);
  const [credits, setCredits] = useState(null);
  const [loading, setLoading] = useState(false);
  const mockCredits = {
    id: 550,
    cast: [
      {
        adult: false,
        gender: 2,
        id: 819,
        known_for_department: "Acting",
        name: "Edward Norton",
        original_name: "Edward Norton",
        popularity: 18.737,
        profile_path: "/5XBzD5WuTyVQZeS4VI25z2moMeY.jpg",
        cast_id: 4,
        character: "The Narrator",
        credit_id: "52fe4250c3a36847f80149f3",
        order: 0,
      },
      // ... lebih banyak cast
    ],
    crew: [
      {
        adult: false,
        gender: 2,
        id: 7467,
        known_for_department: "Directing",
        name: "David Fincher",
        original_name: "David Fincher",
        popularity: 10.896,
        profile_path: "/dcB7JYjDhDTrDULlXQ8hQlZQmUx.jpg",
        credit_id: "52fe4250c3a36847f80149c3",
        department: "Directing",
        job: "Director",
      },
      // ... lebih banyak crew
    ],
  };

  const loadMore = () => {
    setVisibleItems((prev) => prev + 10);
  };

  const getData = async () => {
    setLoading(true);
    try {
      const result = await getCredits({ type, id });
      setCredits(result);
      console.log("credits", result);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // setCredits(mockCredits);
    getData();
  }, []);

  return (
    <div id="movie-credits" className="credits-section">
      <h2 className="section-title">Credits</h2>

      <div className="tabs">
        <button
          className={`tab-button ${activeTab === "cast" ? "active" : ""}`}
          onClick={() => setActiveTab("cast")}
        >
          Cast
        </button>
        <button
          className={`tab-button ${activeTab === "crew" ? "active" : ""}`}
          onClick={() => setActiveTab("crew")}
        >
          Crew
        </button>
      </div>

      <div className="credits-list">
        {activeTab === "cast" ? (
          <>
            {credits?.cast.slice(0, visibleItems).map((person) => (
              <div key={person.credit_id} className="credit-card">
                <div className="profile-image">
                  {person.profile_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                      alt={person.name}
                      //   onError={(e) => {
                      //     e.target.src =
                      //       "https://via.placeholder.com/185x278?text=No+Image";
                      //   }}
                    />
                  ) : (
                    <div className="placeholder-image">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zm-12.54-1.285A7.486 7.486 0 0112 15a7.486 7.486 0 015.855 2.812A8.224 8.224 0 0112 20.25a8.224 8.224 0 01-5.855-2.438zM15.75 9a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="credit-info">
                  <h3 className="person-name">{person.name}</h3>
                  <p className="character">{person.character}</p>
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            {credits.crew.slice(0, visibleItems).map((person) => (
              <div key={person.credit_id} className="credit-card">
                <div className="profile-image">
                  {person.profile_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                      alt={person.name}
                      //   onError={(e) => {
                      //     e.target.src =
                      //       "https://via.placeholder.com/185x278?text=No+Image";
                      //   }}
                    />
                  ) : (
                    <div className="placeholder-image">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zm-12.54-1.285A7.486 7.486 0 0112 15a7.486 7.486 0 015.855 2.812A8.224 8.224 0 0112 20.25a8.224 8.224 0 01-5.855-2.438zM15.75 9a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="credit-info">
                  <h3 className="person-name">{person.name}</h3>
                  <p className="department">{person.department}</p>
                  <p className="job">{person.job}</p>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {(activeTab === "cast" && visibleItems < credits?.cast.length) ||
      (activeTab === "crew" && visibleItems < credits.crew.length) ? (
        <div className="load-more">
          <button onClick={loadMore} className="load-more-button">
            Load More
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default MovieCredits;
