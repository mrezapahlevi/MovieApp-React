import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./People.css";
import CardList from "../../CardList/CardList";
function People() {
  const [poeple, setPoeple] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const navigate = useNavigate();

  const mockPoeple = {
    page: 1,
    results: [
      {
        id: 5248794,
        name: "桃乃木かな",
        original_name: "桃乃木かな",
        media_type: "person",
        adult: false,
        popularity: 0.3865,
        gender: 0,
        profile_path: null,
      },
      {
        id: 5087341,
        name: "雷火剑",
        original_name: "雷火剑",
        media_type: "person",
        adult: false,
        popularity: 0.2731,
        gender: 0,
        known_for_department: "Creator",
        profile_path: null,
      },
      {
        id: 3465682,
        name: "Manami Shindo",
        original_name: "新藤まなみ",
        media_type: "person",
        adult: false,
        popularity: 18.7386,
        gender: 1,
        known_for_department: "Acting",
        profile_path: "/eLxua9KOl2bAiI6YLdghr7BOkSU.jpg",
      },
      {
        id: 2710789,
        name: "Seung Ha",
        original_name: "채승하",
        media_type: "person",
        adult: false,
        popularity: 1.3908,
        gender: 1,
        known_for_department: "Acting",
        profile_path: "/nvSJiHakYrDa3CedKSVOEsbLLX8.jpg",
      },
      {
        id: 1037546,
        name: "Katya Santos",
        original_name: "Katya Santos",
        media_type: "person",
        adult: false,
        popularity: 1.5688,
        gender: 1,
        known_for_department: "Acting",
        profile_path: "/oOEHYLbJKZRvluYzqFJwrFpJ1pc.jpg",
      },
      {
        id: 880,
        name: "Ben Affleck",
        original_name: "Ben Affleck",
        media_type: "person",
        adult: false,
        popularity: 6.6208,
        gender: 2,
        known_for_department: "Acting",
        profile_path: "/aTcqu8cI4wMohU17xTdqmXKTGrw.jpg",
      },
      {
        id: 2472212,
        name: "Sae Bom",
        original_name: "Sae Bom",
        media_type: "person",
        adult: false,
        popularity: 1.125,
        gender: 1,
        known_for_department: "Acting",
        profile_path: "/mM43mwxU8YAbRFJPFEwoFYV0CQO.jpg",
      },
      {
        id: 1158,
        name: "Al Pacino",
        original_name: "Al Pacino",
        media_type: "person",
        adult: false,
        popularity: 5.8984,
        gender: 2,
        known_for_department: "Acting",
        profile_path: "/2dGBb1fOcNdZjtQToVPFxXjm4ke.jpg",
      },
      {
        id: 1572098,
        name: "Yoshiko Fujita",
        original_name: "悠木圭子",
        media_type: "person",
        adult: false,
        popularity: 0.1647,
        gender: 1,
        known_for_department: "Acting",
        profile_path: null,
      },
      {
        id: 10990,
        name: "Emma Watson",
        original_name: "Emma Watson",
        media_type: "person",
        adult: false,
        popularity: 22.0407,
        gender: 1,
        known_for_department: "Acting",
        profile_path: "/A14lLCZYDhfYdBa0fFRpwMDiwRN.jpg",
      },
      {
        id: 2524,
        name: "Tom Hardy",
        original_name: "Tom Hardy",
        media_type: "person",
        adult: false,
        popularity: 17.1923,
        gender: 2,
        known_for_department: "Acting",
        profile_path: "/d81K0RH8UX7tZj49tZaQhZ9ewH.jpg",
      },
      {
        id: 5066876,
        name: "苍井空",
        original_name: "苍井空",
        media_type: "person",
        adult: false,
        popularity: 0.1534,
        gender: 0,
        known_for_department: "Acting",
        profile_path: null,
      },
      {
        id: 10859,
        name: "Ryan Reynolds",
        original_name: "Ryan Reynolds",
        media_type: "person",
        adult: false,
        popularity: 8.9194,
        gender: 2,
        known_for_department: "Acting",
        profile_path: "/l4t0lLxAKMOXG9zCHFQH4WyoQOO.jpg",
      },
      {
        id: 6431,
        name: "Darren Aronofsky",
        original_name: "Darren Aronofsky",
        media_type: "person",
        adult: false,
        popularity: 1.7076,
        gender: 2,
        known_for_department: "Directing",
        profile_path: "/tOjz8mVI2HeQBvU6KNjIExMBsXL.jpg",
      },
      {
        id: 54789,
        name: "Sean Patrick Flanery",
        original_name: "Sean Patrick Flanery",
        media_type: "person",
        adult: false,
        popularity: 0.9113,
        gender: 2,
        known_for_department: "Acting",
        profile_path: "/aHQtxIjMEDWdXqvFJplx0Kcwdn6.jpg",
      },
      {
        id: 5344586,
        name: "石川澪",
        original_name: "石川澪",
        media_type: "person",
        adult: false,
        popularity: 0.1577,
        gender: 0,
        profile_path: null,
      },
      {
        id: 31,
        name: "Tom Hanks",
        original_name: "Tom Hanks",
        media_type: "person",
        adult: false,
        popularity: 9.2472,
        gender: 2,
        known_for_department: "Acting",
        profile_path: "/eKF1sGJRrZJbfBG1KirPt1cfNd3.jpg",
      },
      {
        id: 2963,
        name: "Nicolas Cage",
        original_name: "Nicolas Cage",
        media_type: "person",
        adult: false,
        popularity: 5.9007,
        gender: 2,
        known_for_department: "Acting",
        profile_path: "/ar33qcWbEgREn07ZpXv5Pbj8hbM.jpg",
      },
      {
        id: 3904236,
        name: "Azi Acosta",
        original_name: "Azi Acosta",
        media_type: "person",
        adult: false,
        popularity: 1.7731,
        gender: 1,
        known_for_department: "Acting",
        profile_path: "/ANDA47GMfwbCtHfKafl09rcv6c.jpg",
      },
      {
        id: 287,
        name: "Brad Pitt",
        original_name: "Brad Pitt",
        media_type: "person",
        adult: false,
        popularity: 7.6721,
        gender: 2,
        known_for_department: "Acting",
        profile_path: "/bSk1OGSQ95RDxbUYuIw2NzJDcCa.jpg",
      },
    ],
    total_pages: 246,
    total_results: 4915,
  };

  const handlePersonClick = (personId) => {
    navigate(`/person/${personId}`);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  useEffect(() => {
    setPoeple(mockPoeple.results);
  }, []);

  return (
    <section className="trending-people-section">
      <div className="section-header">
        <h2 className="section-title">Trending People</h2>
        <div className="pagination">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="pagination-button"
          >
            <svg viewBox="0 0 24 24" fill="white">
              <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z" />
            </svg>
          </button>
          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="pagination-button"
          >
            <svg viewBox="0 0 24 24" fill="white">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
            </svg>
          </button>
        </div>
      </div>

      {/* <div className="people-grid">
        <PeopleItems people={poeple} />
      </div> */}

      <CardList>
        <PeopleItems people={poeple} />
      </CardList>
    </section>
  );
}

const PeopleItems = ({ people }) => {
  return (
    <>
      {people.map((person) => (
        <div
          key={person.id}
          className="person-card"
          //   onClick={() => handlePersonClick(person.id)}
        >
          <div className="person-image">
            {person.profile_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w300${person.profile_path}`}
                alt={person.name}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x450?text=No+Image";
                }}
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
          <div className="person-info">
            <h3 className="person-name">{person.name}</h3>
            <p className="person-department">{person.known_for_department}</p>
            <div className="known-for">
              <p className="known-for-title">Known For:</p>
              <div className="known-for-items">
                {/* {person.known_for_department.slice(0, 3).map((item) => (
                    <span key={item.id} className="known-for-item">
                      {item.title || item.name}
                    </span>
                  ))} */}
              </div>
            </div>
            <div className="popularity">
              <svg viewBox="0 0 24 24" fill="#e50914">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z" />
              </svg>
              <span>{person.popularity.toFixed(0)}</span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default People;
