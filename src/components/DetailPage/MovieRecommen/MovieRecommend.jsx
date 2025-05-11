import { useEffect, useState } from "react";
import "./MovieRecommend.css";
import { getRecommendations, getTrailers } from "../../../api/movieApi";
import { useNavigate } from "react-router-dom";

const MovieRecommend = ({ params }) => {
  const { type, id } = params;
  const [recommend, setRecommend] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const mockRecommend = {
    page: 1,
    results: [
      {
        backdrop_path: "/fTrQsdMS2MUw00RnzH0r3JWHhts.jpg",
        id: 1197306,
        title: "A Working Man",
        original_title: "A Working Man",
        overview:
          "Levon Cade left behind a decorated military career in the black ops to live a simple life working construction. But when his boss's daughter, who is like family to him, is taken by human traffickers, his search to bring her home uncovers a world of corruption far greater than he ever could have imagined.",
        poster_path: "/xUkUZ8eOnrOnnJAfusZUqKYZiDu.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [28, 80, 53],
        popularity: 740.0953,
        release_date: "2025-03-26",
        video: false,
        vote_average: 6.297,
        vote_count: 436,
      },
      {
        backdrop_path: "/op3qmNhvwEvyT7UFyPbIfQmKriB.jpg",
        id: 324544,
        title: "In the Lost Lands",
        original_title: "In the Lost Lands",
        overview:
          "A queen sends the powerful and feared sorceress Gray Alys to the ghostly wilderness of the Lost Lands in search of a magical power, where she and her guide, the drifter Boyce, must outwit and outfight both man and demon.",
        poster_path: "/t6HJH3gXtUqVinyFKWi7Bjh73TM.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [14, 12, 28],
        popularity: 364.108,
        release_date: "2025-02-27",
        video: false,
        vote_average: 6.304,
        vote_count: 289,
      },
      {
        backdrop_path: "/k32XKMjmXMGeydykD32jfER3BVI.jpg",
        id: 1045938,
        title: "G20",
        original_title: "G20",
        overview:
          "After the G20 Summit is overtaken by terrorists, President Danielle Sutton must bring all her statecraft and military experience to defend her family and her fellow leaders.",
        poster_path: "/wv6oWAleCJZUk5htrGg413t3GCy.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [28, 9648, 18],
        popularity: 203.212,
        release_date: "2025-04-09",
        video: false,
        vote_average: 6.628,
        vote_count: 380,
      },
      {
        backdrop_path: "/lqHt4icP1GTaNBeVTxTrwTZdoAW.jpg",
        id: 1195430,
        title: "Deva",
        original_title: "देवा",
        overview:
          "Dev Ambre, a ruthless cop, loses his memory in an accident just after he has finished solving a murder case and now has to reinvestigate it while keeping his memory loss a secret from everyone except DCP Farhan Khan.",
        poster_path: "/qxtXzAlEPxmjHILU8k8wduvBSdo.jpg",
        media_type: "movie",
        adult: false,
        original_language: "hi",
        genre_ids: [28, 53, 9648, 80],
        popularity: 75.7272,
        release_date: "2025-01-31",
        video: false,
        vote_average: 6.1,
        vote_count: 44,
      },
      {
        backdrop_path: "/sNx1A3822kEbqeUxvo5A08o4N7o.jpg",
        id: 1195506,
        title: "Novocaine",
        original_title: "Novocaine",
        overview:
          "When the girl of his dreams is kidnapped, everyman Nate turns his inability to feel pain into an unexpected strength in his fight to get her back.",
        poster_path: "/xmMHGz9dVRaMY6rRAlEX4W0Wdhm.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [28, 35, 53],
        popularity: 198.2433,
        release_date: "2025-03-12",
        video: false,
        vote_average: 6.895,
        vote_count: 613,
      },
      {
        backdrop_path: "/yMoEGh8kDEwqsoJumnQLwFJ9V6h.jpg",
        id: 1087891,
        title: "The Amateur",
        original_title: "The Amateur",
        overview:
          "After his life is turned upside down when his wife is killed in a London terrorist attack, a brilliant but introverted CIA decoder takes matters into his own hands when his supervisors refuse to take action.",
        poster_path: "/SNEoUInCa5fAgwuEBMIMBGvkkh.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [53, 28],
        popularity: 63.1442,
        release_date: "2025-04-09",
        video: false,
        vote_average: 6.724,
        vote_count: 203,
      },
      {
        backdrop_path: "/is9bmV6uYXu7LjZGJczxrjJDlv8.jpg",
        id: 1229730,
        title: "Carjackers",
        original_title: "Carjackers",
        overview:
          "By day, they're invisible—valets, hostesses, and bartenders at a luxury hotel. By night, they're the Carjackers, a crew of skilled drivers who track and rob wealthy clients on the road. As they plan their ultimate heist, the hotel director hires a ruthless hitman, to stop them at all costs. With danger closing in, can Nora, Zoe, Steve, and Prestance pull off their biggest score yet?",
        poster_path: "/wbkPMTz2vVai7Ujyp0ag7AM9SrO.jpg",
        media_type: "movie",
        adult: false,
        original_language: "fr",
        genre_ids: [28, 12],
        popularity: 84.3908,
        release_date: "2025-03-27",
        video: false,
        vote_average: 6.119,
        vote_count: 160,
      },
      {
        backdrop_path: "/3lEV4CoKoeT2cZ4fbKEJugZcw6Z.jpg",
        id: 1244944,
        title: "The Woman in the Yard",
        original_title: "The Woman in the Yard",
        overview:
          "In the aftermath of her husband's death, widow Ramona's struggle to raise her two kids is hindered by the arrival of a mysterious woman with supernatural abilities.",
        poster_path: "/n0WS2TsNcS6dtaZKzxipyO7LuCJ.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [27, 9648],
        popularity: 157.7558,
        release_date: "2025-03-27",
        video: false,
        vote_average: 6,
        vote_count: 97,
      },
      {
        backdrop_path: "/gvNKOUCgsSUifdH8RgssZNsOywm.jpg",
        id: 369883,
        title: "Middle School: The Worst Years of My Life",
        original_title: "Middle School: The Worst Years of My Life",
        overview:
          "A quiet teenage artist Rafe Katchadorian has a wild imagination and is sick of middle school and the rules that have been put before him. Rafe and his best friend Leo have come up with a plan: break every rule in the school hand book and as you expect trouble follows.",
        poster_path: "/3rlcvuGlLETfGCq0aaVD526Emlc.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [10751, 35],
        popularity: 5.0176,
        release_date: "2016-10-07",
        video: false,
        vote_average: 6.958,
        vote_count: 426,
      },
      {
        backdrop_path: "/5U3VLeWr2H4Nd3G7IkHItFimsIz.jpg",
        id: 870360,
        title: "The Day the Earth Blew Up: A Looney Tunes Movie",
        original_title: "The Day the Earth Blew Up: A Looney Tunes Movie",
        overview:
          "Porky and Daffy, the classic animated odd couple, turn into unlikely heroes when their antics at the local bubble gum factory uncover a secret alien mind control plot. Against all odds, the two are determined to save their town (and the world!)...that is if they don't drive each other crazy in the process.",
        poster_path: "/s2lB1kaYCdGSnZX5meQCiOR6HfX.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [10751, 35, 12, 16, 878],
        popularity: 28.0249,
        release_date: "2024-08-01",
        video: false,
        vote_average: 7.5,
        vote_count: 65,
      },
      {
        backdrop_path: "/2CcMG34v4PCynvxwmBUwVtNqsKL.jpg",
        id: 1249213,
        title: "Drop",
        original_title: "Drop",
        overview:
          "Violet, a widowed mother on her first date in years, arrives at an upscale restaurant where she is relieved that her date, Henry, is more charming and handsome than she expected. But their chemistry begins to curdle as Violet begins being irritated and then terrorized by a series of anonymous drops to her phone.",
        poster_path: "/dS2S5lpfgRIRQOb7LDCjNsQqKjp.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [27, 9648, 53],
        popularity: 26.0431,
        release_date: "2025-04-10",
        video: false,
        vote_average: 6.486,
        vote_count: 108,
      },
      {
        backdrop_path: "/9ctmJLf3uUngYkwHbRttukm2n5l.jpg",
        id: 1233575,
        title: "Black Bag",
        original_title: "Black Bag",
        overview:
          "When intelligence agent Kathryn Woodhouse is suspected of betraying the nation, her husband – also a legendary agent – faces the ultimate test of whether to be loyal to his marriage, or his country.",
        poster_path: "/hHPovtU4b96LHcoeEwRkGHI5btw.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [18, 9648, 53],
        popularity: 46.4959,
        release_date: "2025-03-12",
        video: false,
        vote_average: 6.3,
        vote_count: 405,
      },
      {
        backdrop_path: "/hNA73rnG4PjSwgojaC2gbO1f8Rt.jpg",
        id: 696506,
        title: "Mickey 17",
        original_title: "Mickey 17",
        overview:
          "Unlikely hero Mickey Barnes finds himself in the extraordinary circumstance of working for an employer who demands the ultimate commitment to the job… to die, for a living.",
        poster_path: "/edKpE9B5qN3e559OuMCLZdW1iBZ.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [878, 35, 12],
        popularity: 101.8719,
        release_date: "2025-02-28",
        video: false,
        vote_average: 6.912,
        vote_count: 1749,
      },
      {
        backdrop_path: "/jhL4eTpccoZSVehhcR8DKLSBHZy.jpg",
        id: 822119,
        title: "Captain America: Brave New World",
        original_title: "Captain America: Brave New World",
        overview:
          "After meeting with newly elected U.S. President Thaddeus Ross, Sam finds himself in the middle of an international incident. He must discover the reason behind a nefarious global plot before the true mastermind has the entire world seeing red.",
        poster_path: "/pzIddUEMWhWzfvLI3TwxUG2wGoi.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [28, 53, 878],
        popularity: 262.1664,
        release_date: "2025-02-12",
        video: false,
        vote_average: 6.145,
        vote_count: 1629,
      },
      {
        backdrop_path: "/rtpFIgy1YYw3kx7PCyNhi6xmEFb.jpg",
        id: 1102493,
        title: "Small Things Like These",
        original_title: "Small Things Like These",
        overview:
          "In 1985, while working as a coal merchant to support his family, Bill Furlong discovers disturbing secrets kept by the local convent and uncovers truths of his own; forcing him to confront his past and the complicit silence of a small Irish town controlled by the Catholic Church.",
        poster_path: "/rdcO38cbWFg002nXg5QYtk7Tz4L.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [18],
        popularity: 4.7485,
        release_date: "2024-11-01",
        video: false,
        vote_average: 6.871,
        vote_count: 228,
      },
      {
        backdrop_path: "/qSOMdbZ6AOdHR999HWwVAh6ALFI.jpg",
        id: 1249289,
        title: "Alarum",
        original_title: "Alarum",
        overview:
          "Two married spies caught in the crosshairs of an international intelligence network will stop at nothing to obtain a critical asset. Joe and Lara are agents living off the grid whose quiet retreat at a winter resort is blown to shreds when members of the old guard suspect the two may have joined an elite team of rogue spies, known as Alarum.",
        poster_path: "/v313aUGmMNj6yNveaiQXysBmjVS.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [28, 80, 53],
        popularity: 37.5025,
        release_date: "2025-01-16",
        video: false,
        vote_average: 5.754,
        vote_count: 256,
      },
      {
        backdrop_path: "/6dC7ULfiutxwEAs7LjWHL2Tc7Zv.jpg",
        id: 1124620,
        title: "The Monkey",
        original_title: "The Monkey",
        overview:
          "When twin brothers find a mysterious wind-up monkey, a series of outrageous deaths tear their family apart. Twenty-five years later, the monkey begins a new killing spree forcing the estranged brothers to confront the cursed toy.",
        poster_path: "/yYa8Onk9ow7ukcnfp2QWVvjWYel.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [27, 35],
        popularity: 176.0046,
        release_date: "2025-02-14",
        video: false,
        vote_average: 5.864,
        vote_count: 505,
      },
      {
        backdrop_path: "/96w2p3xKIgvuSTJsNVnvNFqOhPJ.jpg",
        id: 1317088,
        title: "The Assessment",
        original_title: "The Assessment",
        overview:
          "In a climate change-ravaged world, a utopian society optimizes life, including parenthood assessments. A successful couple faces scrutiny by an evaluator over seven days to determine their fitness for childbearing.",
        poster_path: "/fTWki5Cl8OU3UjQiMcPIynR9QEV.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [878, 18, 53],
        popularity: 10.278,
        release_date: "2025-03-21",
        video: false,
        vote_average: 6.9,
        vote_count: 30,
      },
      {
        backdrop_path: "/4PXjYqkuBabnSAOaacAERf2D9zE.jpg",
        id: 931940,
        title: "The Fix",
        original_title: "The Fix",
        overview:
          "When a troubled model takes a new drug at a party, she suffers a shocking transformation. Pursued by authorities and a dangerous gang, she hunts for a fix to reverse these effects, only to discover her mutations could save the human race.",
        poster_path: "/vY7bY2xZymoIOti4WM5K29OMzCS.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [878, 28, 27],
        popularity: 2.4058,
        release_date: "2024-06-23",
        video: false,
        vote_average: 5.6,
        vote_count: 28,
      },
      {
        backdrop_path: "/nH2Qz4Y6SZs4QE8XyEJzXRMo8CO.jpg",
        id: 1291712,
        title: "Le assaggiatrici",
        original_title: "Le assaggiatrici",
        overview:
          "The film follows in the wake of young Rosa who flees bomb-stricken Berlin in the autumn of 1943 and heads to a small, isolated village near the eastern border. This is where her in-laws live and where her husband, who’s deployed on the front, has advised she take shelter until the war ends and he returns. Rosa soon discovers that this seemingly sleepy village conceals a secret: in the forest bordering the hamlet is Hitler’s headquarters, the Wolf’s Lair.",
        poster_path: "/AbNWXqrWijjM00tcclWbMAq1Hfy.jpg",
        media_type: "movie",
        adult: false,
        original_language: "en",
        genre_ids: [18, 36],
        popularity: 1.5027,
        release_date: "2025-03-27",
        video: false,
        vote_average: 6.639,
        vote_count: 72,
      },
    ],
    total_pages: 2,
    total_results: 40,
  };

  const getData = async () => {
    setLoading(true);
    try {
      const result = await getRecommendations({ type, id });
      setRecommend(result);
      console.log("recommen", result);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // setRecommend(mockRecommend);
    getData();
  }, []);

  if (!recommend || recommend.results.length === 0) {
    return null; // Jangan render jika tidak ada rekomendasi
  }

  const visibleRecommendations = expanded
    ? recommend.results
    : recommend.results.slice(0, 5);

  return (
    <div id="movie-recommend" className="recommendations-section">
      <h2 className="section-title">More Like This</h2>

      <div className="recommendations-grid">
        {visibleRecommendations.map((movie) => (
          <div
            key={movie.id}
            className="recommendation-card"
            onClick={() => navigate(`/${movie.media_type}/detail/${movie.id}`)}
          >
            <div className="movie-poster">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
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
            <div className="movie-info">
              <h3 className="movie-title">{movie.title}</h3>
              <div className="movie-meta">
                <span className="release-year">
                  {movie.release_date
                    ? new Date(movie.release_date).getFullYear()
                    : "N/A"}
                </span>
                <span className="vote-average">
                  ⭐{" "}
                  {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {recommend.results.length > 6 && (
        <div className="load-more">
          <button
            className="toggle-expand"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show Less" : "Show All"}
          </button>
        </div>
      )}
    </div>
  );
};

export default MovieRecommend;
