import React, { useEffect, useState } from "react";
import "./TvSeries.css";
import Layout from "../../components/Layout";
import { getNowPlaying, getTrending } from "../../api/movieApi";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";
import { useNavigate, useParams } from "react-router-dom";

function TvSeries() {
  const { page } = useParams();
  const [tvSeries, setTvSeries] = useState([]);
  const [currentPage, setCurrentPage] = useState(parseInt(page) || 1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [intersectingElements, setObserverRef] = useIntersectionObserver({});
  const navigate = useNavigate();

  const mockTvSeries = {
    dates: {
      maximum: "2025-05-07",
      minimum: "2025-03-26",
    },
    page: 1,
    results: [
      {
        adult: false,
        backdrop_path: "/ybBIIzDL1B9yH8OVFav81JTZmoN.jpg",
        genre_ids: [53, 28],
        id: 1233069,
        original_language: "de",
        original_title: "Exterritorial",
        overview:
          "When her son vanishes inside a US consulate, ex-special forces soldier Sara does everything in her power to find him — and uncovers a dark conspiracy.",
        popularity: 743.5387,
        poster_path: "/qWTfHG8KdXwr0bqypYbNZLenh0J.jpg",
        release_date: "2025-04-29",
        title: "Exterritorial",
        video: false,
        vote_average: 6.91,
        vote_count: 146,
      },
      {
        adult: false,
        backdrop_path: "/fTrQsdMS2MUw00RnzH0r3JWHhts.jpg",
        genre_ids: [28, 80, 53],
        id: 1197306,
        original_language: "en",
        original_title: "A Working Man",
        overview:
          "Levon Cade left behind a decorated military career in the black ops to live a simple life working construction. But when his boss's daughter, who is like family to him, is taken by human traffickers, his search to bring her home uncovers a world of corruption far greater than he ever could have imagined.",
        popularity: 503.7924,
        poster_path: "/6FRFIogh3zFnVWn7Z6zcYnIbRcX.jpg",
        release_date: "2025-03-26",
        title: "A Working Man",
        video: false,
        vote_average: 6.502,
        vote_count: 562,
      },
      {
        adult: false,
        backdrop_path: "/44YfHklKam8COMUxDZop2Lnp0CS.jpg",
        genre_ids: [28, 80, 53],
        id: 668489,
        original_language: "en",
        original_title: "Havoc",
        overview:
          "When a drug heist swerves lethally out of control, a jaded cop fights his way through a corrupt city's criminal underworld to save a politician's son.",
        popularity: 420.0221,
        poster_path: "/r46leE6PSzLR3pnVzaxx5Q30yUF.jpg",
        release_date: "2025-04-24",
        title: "Havoc",
        video: false,
        vote_average: 6.612,
        vote_count: 493,
      },
      {
        adult: false,
        backdrop_path: "/1AWjIUgbZYaKbwUH5qoJaKCcRkf.jpg",
        genre_ids: [99],
        id: 1471014,
        original_language: "en",
        original_title: "Van Gogh by Vincent",
        overview:
          "In a career that lasted only ten years, Vincent Van Gogh painted one subject more than any other: himself. This is the story of Vincent told using eight of his most iconic self-portraits.",
        popularity: 327.0302,
        poster_path: "/z73X4WKZghBh5fri31o8P6vBEB2.jpg",
        release_date: "2025-03-26",
        title: "Van Gogh by Vincent",
        video: false,
        vote_average: 6.094,
        vote_count: 16,
      },
      {
        adult: false,
        backdrop_path: "/rthMuZfFv4fqEU4JVbgSW9wQ8rs.jpg",
        genre_ids: [28, 12, 878],
        id: 986056,
        original_language: "en",
        original_title: "Thunderbolts*",
        overview:
          "After finding themselves ensnared in a death trap, seven disillusioned castoffs must embark on a dangerous mission that will force them to confront the darkest corners of their pasts.",
        popularity: 406.2641,
        poster_path: "/vnfgoohSwKNOcRfJOPULXTvX0cu.jpg",
        release_date: "2025-04-30",
        title: "Thunderbolts*",
        video: false,
        vote_average: 7.612,
        vote_count: 398,
      },
      {
        adult: false,
        backdrop_path: "/2Nti3gYAX513wvhp8IiLL6ZDyOm.jpg",
        genre_ids: [10751, 35, 12, 14],
        id: 950387,
        original_language: "en",
        original_title: "A Minecraft Movie",
        overview:
          "Four misfits find themselves struggling with ordinary problems when they are suddenly pulled through a mysterious portal into the Overworld: a bizarre, cubic wonderland that thrives on imagination. To get back home, they'll have to master this world while embarking on a magical quest with an unexpected, expert crafter, Steve.",
        popularity: 388.1487,
        poster_path: "/iPPTGh2OXuIv6d7cwuoPkw8govp.jpg",
        release_date: "2025-03-31",
        title: "A Minecraft Movie",
        video: false,
        vote_average: 6.196,
        vote_count: 812,
      },
      {
        adult: false,
        backdrop_path: "/kFXtAwJYbRTqiyQpE9kDc8qEP3X.jpg",
        genre_ids: [28, 53],
        id: 1225915,
        original_language: "hi",
        original_title: "ज्वेल थीफ: द हीस्ट बिगिन्स",
        overview:
          "In this high-octane battle of wits and wills, ingenious con artist Rehan devises a diamond heist while trying to outsmart Rajan, his sadistic adversary.",
        popularity: 322.6105,
        poster_path: "/eujLbO0kf1eqWC8XpHUJdtAVW2J.jpg",
        release_date: "2025-04-25",
        title: "Jewel Thief: The Heist Begins",
        video: false,
        vote_average: 6.5,
        vote_count: 32,
      },
      {
        adult: false,
        backdrop_path: "/op3qmNhvwEvyT7UFyPbIfQmKriB.jpg",
        genre_ids: [28, 14, 12],
        id: 324544,
        original_language: "en",
        original_title: "In the Lost Lands",
        overview:
          "A queen sends the powerful and feared sorceress Gray Alys to the ghostly wilderness of the Lost Lands in search of a magical power, where she and her guide, the drifter Boyce, must outwit and outfight both man and demon.",
        popularity: 265.4894,
        poster_path: "/dDlfjR7gllmr8HTeN6rfrYhTdwX.jpg",
        release_date: "2025-02-27",
        title: "In the Lost Lands",
        video: false,
        vote_average: 6.337,
        vote_count: 329,
      },
      {
        adult: false,
        backdrop_path: "/eDBZN0TbWkxoAB0qIDFagVcPPTN.jpg",
        genre_ids: [27, 14, 35, 12],
        id: 1153714,
        original_language: "en",
        original_title: "Death of a Unicorn",
        overview:
          "A father and daughter accidentally hit and kill a unicorn while en route to a weekend retreat, where his billionaire boss seeks to exploit the creature’s miraculous curative properties.",
        popularity: 290.5672,
        poster_path: "/lXR32JepFwD1UHkplWqtBP1K79z.jpg",
        release_date: "2025-03-27",
        title: "Death of a Unicorn",
        video: false,
        vote_average: 6.284,
        vote_count: 141,
      },
      {
        adult: false,
        backdrop_path: "/1hBtO9tXP60IFBZD27OsbaBmxs5.jpg",
        genre_ids: [37, 28],
        id: 1414048,
        original_language: "en",
        original_title: "Day of Reckoning",
        overview:
          "Put-upon lawman John Dorsey is on the verge of losing his wife and his job as sheriff, so he posses up with bullish U.S. Marshall Butch Hayden to hold outlaw Emily Rusk hostage. A battle of wills ensues as Emily turns the posse on themselves, but as her marauding husband and his gang approach, Emily and John realize they will need each other to survive.",
        popularity: 253.8214,
        poster_path: "/cVSjSQryFUERYSdOmdgJ2m0eBte.jpg",
        release_date: "2025-03-28",
        title: "Day of Reckoning",
        video: false,
        vote_average: 6.846,
        vote_count: 13,
      },
      {
        adult: false,
        backdrop_path: "/svLj9iyRmmeNVRsMreANn7DPPZE.jpg",
        genre_ids: [27],
        id: 1356236,
        original_language: "en",
        original_title: "Saint Catherine",
        overview:
          "An orphaned girl is rescued from a satanic ritual and taken to Saint Catherine Institute for homeless youth. There she will learn new skills while facing demons that stalk her.",
        popularity: 243.258,
        poster_path: "/hBJdzKPeDaC96AzlrtMWBomYSZV.jpg",
        release_date: "2025-04-11",
        title: "Saint Catherine",
        video: false,
        vote_average: 6.063,
        vote_count: 16,
      },
      {
        adult: false,
        backdrop_path: "/nAxGnGHOsfzufThz20zgmRwKur3.jpg",
        genre_ids: [27, 10402, 53],
        id: 1233413,
        original_language: "en",
        original_title: "Sinners",
        overview:
          "Trying to leave their troubled lives behind, twin brothers return to their hometown to start again, only to discover that an even greater evil is waiting to welcome them back.",
        popularity: 202.7984,
        poster_path: "/jYfMTSiFFK7ffbY2lay4zyvTkEk.jpg",
        release_date: "2025-04-16",
        title: "Sinners",
        video: false,
        vote_average: 7.6,
        vote_count: 548,
      },
      {
        adult: false,
        backdrop_path: "/6dC7ULfiutxwEAs7LjWHL2Tc7Zv.jpg",
        genre_ids: [27, 35],
        id: 1124620,
        original_language: "en",
        original_title: "The Monkey",
        overview:
          "When twin brothers find a mysterious wind-up monkey, a series of outrageous deaths tear their family apart. Twenty-five years later, the monkey begins a new killing spree forcing the estranged brothers to confront the cursed toy.",
        popularity: 202.4366,
        poster_path: "/yYa8Onk9ow7ukcnfp2QWVvjWYel.jpg",
        release_date: "2025-02-14",
        title: "The Monkey",
        video: false,
        vote_average: 5.904,
        vote_count: 568,
      },
      {
        adult: false,
        backdrop_path: "/Zes06xI18u47pblwRGTtqRm0R8.jpg",
        genre_ids: [28, 53, 80, 18],
        id: 1276073,
        original_language: "ja",
        original_title: "新幹線大爆破",
        overview:
          "When panic erupts on a Tokyo-bound bullet train that will explode if it slows below 100 kph, authorities race against time to save everyone on board.",
        popularity: 168.9541,
        poster_path: "/uxYMN7egzwU9dQWmlm9tVTVpBbe.jpg",
        release_date: "2025-04-23",
        title: "Bullet Train Explosion",
        video: false,
        vote_average: 6.848,
        vote_count: 135,
      },
      {
        adult: false,
        backdrop_path: "/2CcMG34v4PCynvxwmBUwVtNqsKL.jpg",
        genre_ids: [9648, 53],
        id: 1249213,
        original_language: "en",
        original_title: "Drop",
        overview:
          "Violet, a widowed mother on her first date in years, arrives at an upscale restaurant where she is relieved that her date, Henry, is more charming and handsome than she expected. But their chemistry begins to curdle as Violet begins being irritated and then terrorized by a series of anonymous drops to her phone.",
        popularity: 162.6423,
        poster_path: "/dS2S5lpfgRIRQOb7LDCjNsQqKjp.jpg",
        release_date: "2025-04-10",
        title: "Drop",
        video: false,
        vote_average: 6.6,
        vote_count: 232,
      },
      {
        adult: false,
        backdrop_path: "/k32XKMjmXMGeydykD32jfER3BVI.jpg",
        genre_ids: [28, 9648, 18],
        id: 1045938,
        original_language: "en",
        original_title: "G20",
        overview:
          "After the G20 Summit is overtaken by terrorists, President Danielle Sutton must bring all her statecraft and military experience to defend her family and her fellow leaders.",
        popularity: 118.1257,
        poster_path: "/wv6oWAleCJZUk5htrGg413t3GCy.jpg",
        release_date: "2025-04-09",
        title: "G20",
        video: false,
        vote_average: 6.567,
        vote_count: 445,
      },
      {
        adult: false,
        backdrop_path: "/sNx1A3822kEbqeUxvo5A08o4N7o.jpg",
        genre_ids: [28, 35, 53],
        id: 1195506,
        original_language: "en",
        original_title: "Novocaine",
        overview:
          "When the girl of his dreams is kidnapped, everyman Nate turns his inability to feel pain into an unexpected strength in his fight to get her back.",
        popularity: 125.8023,
        poster_path: "/xmMHGz9dVRaMY6rRAlEX4W0Wdhm.jpg",
        release_date: "2025-03-12",
        title: "Novocaine",
        video: false,
        vote_average: 6.913,
        vote_count: 686,
      },
      {
        adult: false,
        backdrop_path: "/1YMrOtrW7b4pL2lfD8UciZPOJGs.jpg",
        genre_ids: [18, 53, 9648],
        id: 974576,
        original_language: "en",
        original_title: "Conclave",
        overview:
          "After the unexpected death of the Pope, Cardinal Lawrence is tasked with managing the covert and ancient ritual of electing a new one. Sequestered in the Vatican with the Catholic Church’s most powerful leaders until the process is complete, Lawrence finds himself at the center of a conspiracy that could lead to its downfall.",
        popularity: 114.4582,
        poster_path: "/l4WXg5oQPK6GVlISKQNIUGb8rKJ.jpg",
        release_date: "2024-10-25",
        title: "Conclave",
        video: false,
        vote_average: 7.211,
        vote_count: 2274,
      },
      {
        adult: false,
        backdrop_path: "/rdxdvXQGqCj2Vb7SvTL8gdxlSzI.jpg",
        genre_ids: [80, 53, 28],
        id: 870028,
        original_language: "en",
        original_title: "The Accountant²",
        overview:
          "When an old acquaintance is murdered, Wolff is compelled to solve the case. Realizing more extreme measures are necessary, Wolff recruits his estranged and highly lethal brother, Brax, to help. In partnership with Marybeth Medina, they uncover a deadly conspiracy, becoming targets of a ruthless network of killers who will stop at nothing to keep their secrets buried.",
        popularity: 108.5178,
        poster_path: "/kMDUS7VmFhb2coRfVBoGLR8ADBt.jpg",
        release_date: "2025-04-23",
        title: "The Accountant²",
        video: false,
        vote_average: 7.2,
        vote_count: 114,
      },
      {
        adult: false,
        backdrop_path: "/sQa299yggIkxfwKJFgzYwDdsC9t.jpg",
        genre_ids: [878, 27, 53],
        id: 931349,
        original_language: "en",
        original_title: "Ash",
        overview:
          "A woman wakes up on a distant planet and finds the crew of her space station viciously killed. Her investigation into what happened sets in motion a terrifying chain of events.",
        popularity: 88.4333,
        poster_path: "/5Oz39iyRuztiA8XqCNVDBuy2Ut3.jpg",
        release_date: "2025-03-20",
        title: "Ash",
        video: false,
        vote_average: 5.369,
        vote_count: 183,
      },
    ],
    total_pages: 278,
    total_results: 5554,
  };

  const getData = async () => {
    setLoading(true);
    try {
      const result = await getTrending({
        pages: currentPage,
        time: "day",
        type: "tv",
      });
      const sorted = result.results;
      setTvSeries(sorted);
      setTotalPages(result.total_pages);
      console.log(result);
      const element = document.querySelector(".tvSeries-header");
      element.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
      console.log(error);
      // setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // setTvSeries(mockTvSeries.results);
    // setTotalPages(mockTvSeries.total_pages);
    getData();
  }, [currentPage]);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
    navigate(`/tv-series/${currentPage - 1}`);
  };

  const handleNextPage = () => {
    // if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    setCurrentPage(currentPage + 1);
    navigate(`/tv-series/${currentPage + 1}`);
  };

  return (
    <Layout title={"Tv-Series"}>
      <div id="tvSeries" className="tvSeries">
        <div className="tvSeries-header">
          <h2 className="tvSeries-header-title">TvSeries List</h2>
        </div>
        {loading && <div className="loading">Loading TvSeries...</div>}

        <div className="tvSeries-list">
          {tvSeries.map((tvSeries, index) => {
            const card = `tvseries-card-${tvSeries.id}`;
            return (
              <div
                key={tvSeries.id}
                id={card}
                ref={setObserverRef(index)}
                className={`recommendation-card ${
                  intersectingElements[card] ? "active" : ""
                }`}
                style={{
                  animationDelay: `${index / 10 + 0.3}s`,
                }}
                onClick={() => navigate(`/tv/detail/${tvSeries.id}`)}
              >
                <MovieItems tvSeries={tvSeries} />
              </div>
            );
          })}
        </div>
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
    </Layout>
  );
}

const MovieItems = ({ tvSeries }) => {
  return (
    <>
      <div className="tvSeries-poster">
        {tvSeries.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w300${tvSeries.poster_path}`}
            alt={tvSeries.title}
          />
        ) : (
          <div className="poster-placeholder">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4 5a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V7a2 2 0 00-2-2H4zm0 12h16V7H4v10z"
                clipRule="evenodd"
              />
              <path d="M8 9a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H9a1 1 0 01-1-1V9z" />
            </svg>
          </div>
        )}
      </div>
      <div className="tvSeries-info">
        <h3 className="tvSeries-title">{tvSeries.name}</h3>
        <div className="tvSeries-meta">
          <span className="release-year">
            {tvSeries.first_air_date
              ? new Date(tvSeries.first_air_date).getFullYear()
              : "N/A"}
          </span>
          <span className="vote-average">
            ⭐{" "}
            {tvSeries.vote_average ? tvSeries.vote_average.toFixed(1) : "N/A"}
          </span>
        </div>
      </div>
    </>
  );
};

export default TvSeries;
