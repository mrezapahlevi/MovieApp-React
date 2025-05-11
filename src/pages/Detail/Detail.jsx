import { useState, useEffect } from "react";
import "./Detail.css";
import { useParams } from "react-router-dom";
import { getDetail } from "../../api/movieApi";
import MovieCredits from "../../components/DetailPage/MovieCredits/MovieCredits";
import MovieVideos from "../../components/DetailPage/MovieVideos/MovieVideos";
import MovieRecommend from "../../components/DetailPage/MovieRecommen/MovieRecommend";
import Layout from "../../components/Layout";

const Detail = ({ movieId }) => {
  const { type, id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFullOverview, setShowFullOverview] = useState(false);

  const fetchMovieDetails = async () => {
    setLoading(true);
    try {
      // Data contoh dengan struktur sesuai permintaan
      const mockMovie = {
        adult: true,
        backdrop_path: "/hZkgoQYus5vegHoetLkCJzb17zJ.jpg",
        belongs_to_collection: null,
        budget: 63000000,
        genres: [
          { id: 18, name: "Drama" },
          { id: 53, name: "Thriller" },
          { id: 35, name: "Comedy" },
        ],
        homepage: "http://www.foxmovies.com/movies/fight-club",
        id: movieId,
        imdb_id: "tt0137523",
        original_language: "en",
        original_title: "Fight Club",
        overview:
          "A depressed man suffering from insomnia meets a strange soap salesman named Tyler Durden and soon finds himself living in his squalid house after his perfect apartment is destroyed. The two bored men form an underground club with strict rules and fight other men who are fed up with their mundane lives. Their perfect partnership frays when Marla, a fellow support group crasher, attracts Tyler's attention.",
        popularity: 61.416,
        poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
        production_companies: [
          {
            id: 508,
            logo_path: "/7PzJdsLGlR7oW4J0J5Xcd0pHGRg.png",
            name: "Regency Enterprises",
            origin_country: "US",
          },
          {
            id: 711,
            logo_path: "/tEiIH5QesdheJmDAqQwvtN60727.png",
            name: "Fox 2000 Pictures",
            origin_country: "US",
          },
        ],
        production_countries: [
          {
            iso_3166_1: "US",
            name: "United States of America",
          },
        ],
        release_date: "1999-10-15",
        revenue: 100853753,
        runtime: 139,
        spoken_languages: [
          {
            english_name: "English",
            iso_639_1: "en",
            name: "English",
          },
        ],
        status: "Released",
        tagline: "Mischief. Mayhem. Soap.",
        title: "Fight Club",
        video: false,
        vote_average: 8.4,
        vote_count: 26280,
      };

      setMovie(mockMovie);
    } catch (error) {
      console.error("Error fetching movie details:", error);
    } finally {
      setLoading(false);
    }
  };

  const getData = async () => {
    setLoading(true);
    try {
      const result = await getDetail({ type, id });
      setMovie(result);
      console.log(result);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Simulasi fetch data dari API

    // fetchMovieDetails();
    getData();
  }, [type, id]);

  if (loading) {
    return <div className="loading">Loading Detail...</div>;
  }

  // if (!movie) {
  //   return <div className="error">Movie not found</div>;
  // }

  const toggleOverview = () => {
    setShowFullOverview(!showFullOverview);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatRuntime = (minutes) => {
    if (!minutes) return "";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <Layout title={movie.title || movie.original_name}>
      <div id="movie_detail" className="movie-detail-container">
        {/* Hero Section dengan backdrop */}
        <div
          className="movie-hero"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.9)), url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
          }}
        >
          <div id="movie_hero_content" className="movie-hero-content">
            <div className="movie-poster">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
            </div>

            <div className="movie-info">
              <h1 className="movie-title">
                {movie.title || movie.original_name}
                {movie.adult && <span className="age-rating">18+</span>}
              </h1>

              <div className="movie-meta">
                <span className="release-year">
                  {type === "movie"
                    ? new Date(movie.release_date).getFullYear()
                    : `${new Date(
                        movie.first_air_date
                      ).getFullYear()} - ${new Date(
                        movie.last_air_date
                      ).getFullYear()}`}
                </span>
                <span className="runtime">
                  {type === "movie"
                    ? formatRuntime(movie.runtime)
                    : formatRuntime(movie.episode_run_time[0])}
                </span>
                <span className="status">{movie.status}</span>
                <span className="vote-average">
                  ⭐ {movie.vote_average.toFixed(1)} (
                  {movie.vote_count.toLocaleString()} votes)
                </span>
              </div>

              <div
                className={`movie-overview ${
                  showFullOverview ? "expanded" : ""
                }`}
              >
                <p>{movie.overview}</p>
                {movie.overview.length > 300 && (
                  <button onClick={toggleOverview} className="toggle-overview">
                    {showFullOverview ? "Show Less" : "Read More"}
                  </button>
                )}
              </div>

              <div className="movie-tagline">{movie.tagline}</div>
            </div>
          </div>
        </div>

        {/* Detail Section */}
        {type === "movie" ? (
          <MovieDetailSection movie={movie} formatCurrency={formatCurrency} />
        ) : (
          <TvSeriesDetailSection series={movie} formatRuntime={formatRuntime} />
        )}

        {/* Credits */}
        <MovieCredits params={{ type, id }} />

        {/* Trailers */}
        <MovieVideos params={{ type, id }} />

        {/* Recommendations */}
        <MovieRecommend params={{ type, id }} />
      </div>
    </Layout>
  );
};

const MovieDetailSection = ({ movie, formatCurrency }) => {
  return (
    <div className="movie-detail-section">
      <div className="detail-column">
        <h3>Details</h3>
        <div className="detail-item">
          <span className="detail-label">Original Title:</span>
          <span>{movie.original_title}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Status:</span>
          <span>{movie.status}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Release Date:</span>
          <span>{new Date(movie.release_date).toLocaleDateString()}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Budget:</span>
          <span>{formatCurrency(movie.budget)}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Revenue:</span>
          <span>{formatCurrency(movie.revenue)}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Homepage:</span>
          <a href={movie.homepage} target="_blank" rel="noopener noreferrer">
            {movie.homepage}
          </a>
        </div>
        <div className="detail-item">
          <span className="detail-label">IMDb ID:</span>
          <a
            href={`https://www.imdb.com/title/${movie.imdb_id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {movie.imdb_id}
          </a>
        </div>
      </div>

      <div className="detail-column">
        <h3>Genres</h3>
        <div className="genres-list">
          {movie.genres.map((genre) => (
            <span key={genre.id} className="genre-tag">
              {genre.name}
            </span>
          ))}
        </div>

        <h3>Production Companies</h3>
        <div className="companies-list">
          {movie.production_companies.map((company) => (
            <div key={company.id} className="company-item">
              {company.logo_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
                  alt={company.name}
                  className="company-logo"
                />
              ) : (
                <span>{company.name}</span>
              )}
            </div>
          ))}
        </div>

        <h3>Spoken Languages</h3>
        <div className="languages-list">
          {movie.spoken_languages.map((lang) => (
            <span key={lang.iso_639_1} className="language-tag">
              {lang.english_name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const TvSeriesDetailSection = ({ series, formatRuntime }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="main-content">
      <div className="tabs">
        <button
          className={`tab-button ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          className={`tab-button ${activeTab === "seasons" ? "active" : ""}`}
          onClick={() => setActiveTab("seasons")}
        >
          Seasons
        </button>
        <button
          className={`tab-button ${activeTab === "creators" ? "active" : ""}`}
          onClick={() => setActiveTab("creators")}
        >
          Creators
        </button>
        <button
          className={`tab-button ${activeTab === "details" ? "active" : ""}`}
          onClick={() => setActiveTab("details")}
        >
          Details
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "overview" && (
          <div className="overview-content">
            <h3>Last Episode</h3>
            {series.last_episode_to_air && (
              <div className="episode-card">
                <div className="episode-info">
                  <h4>
                    S{series.last_episode_to_air.season_number}E
                    {series.last_episode_to_air.episode_number}:{" "}
                    {series.last_episode_to_air.name}
                  </h4>
                  <p className="air-date">
                    Aired on {formatDate(series.last_episode_to_air.air_date)}
                  </p>
                  <p className="episode-overview">
                    {series.last_episode_to_air.overview}
                  </p>
                  <div className="episode-meta">
                    <span>
                      Runtime:{" "}
                      {formatRuntime(series.last_episode_to_air.runtime)}
                    </span>
                    <span>
                      ⭐ {series.last_episode_to_air.vote_average.toFixed(1)}
                    </span>
                  </div>
                </div>
                {series.last_episode_to_air.still_path && (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${series.last_episode_to_air.still_path}`}
                    alt={series.last_episode_to_air.name}
                    className="episode-still"
                  />
                )}
              </div>
            )}

            {series.next_episode_to_air && (
              <>
                <h3>Next Episode</h3>
                <div className="next-episode">
                  <p>
                    <strong>
                      S{series.next_episode_to_air.season_number}E
                      {series.next_episode_to_air.episode_number}:{" "}
                      {series.next_episode_to_air.name}
                    </strong>
                    <br />
                    Airs on {formatDate(series.next_episode_to_air.air_date)}
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "seasons" && (
          <div className="seasons-content">
            <div className="seasons-grid">
              {series.seasons.map((season) => (
                <div key={season.id} className="season-card">
                  <div className="season-poster">
                    {season.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w300${season.poster_path}`}
                        alt={season.name}
                      />
                    ) : (
                      <div className="poster-placeholder">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H4V5h16v14z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="season-info">
                    <h4>{season.name}</h4>
                    <p className="season-meta">
                      {season.episode_count} episodes |{" "}
                      {season.air_date
                        ? new Date(season.air_date).getFullYear()
                        : "N/A"}
                    </p>
                    {season.vote_average > 0 && (
                      <p className="season-rating">
                        ⭐ {season.vote_average.toFixed(1)}
                      </p>
                    )}
                    {season.overview && (
                      <p className="season-overview">{season.overview}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "creators" && (
          <div className="creators-content">
            <h3>Created By</h3>
            <div className="creators-grid">
              {series.created_by.map((creator) => (
                <div key={creator.id} className="creator-card">
                  <div className="creator-image">
                    {creator.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w200${creator.profile_path}`}
                        alt={creator.name}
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

                  <h4 className="creator-name">{creator.name}</h4>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "details" && (
          <div className="movie-detail-section">
            <div className="detail-column">
              <div className="detail-item">
                <span className="detail-label">Networks</span>
                <div className="networks">
                  {series.networks.map((network) => (
                    <div key={network.id} className="network">
                      {network.logo_path && (
                        <img
                          src={`https://image.tmdb.org/t/p/w300${network.logo_path}`}
                          alt={network.name}
                          className="network-logo"
                        />
                      )}
                      <span>{network.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-label">Genres</span>
                <div className="genres">
                  {series.genres.map((genre) => (
                    <span key={genre.id} className="genre">
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-label">Production Companies</span>
                <div className="companies">
                  {series.production_companies.map((company) => (
                    <div key={company.id} className="company">
                      {company.logo_path && (
                        <img
                          src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
                          alt={company.name}
                          className="company-logo"
                        />
                      )}
                      <span>{company.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-label">Original Language</span>
                <p>{series.original_language}</p>
              </div>

              <div className="detail-item">
                <span className="detail-label">Number of Seasons</span>
                <p>{series.number_of_seasons}</p>
              </div>

              <div className="detail-item">
                <span className="detail-label">Number of Episodes</span>
                <p>{series.number_of_episodes}</p>
              </div>

              <div className="detail-item">
                <span className="detail-label">Type</span>
                <p>{series.type}</p>
              </div>

              <div className="detail-item">
                <span className="detail-label">Homepage</span>
                {series.homepage ? (
                  <span>
                    <a
                      href={series.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {series.homepage}
                    </a>
                  </span>
                ) : (
                  <p>N/A</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Detail;
