import { useState, useEffect } from "react";
import "./Detail.css";
import { useParams } from "react-router-dom";
import { getDetail } from "../../api/movieApi";
import MovieCredits from "../../components/DetailPage/MovieCredits/MovieCredits";
import MovieVideos from "../../components/DetailPage/MovieVideos/MovieVideos";
import MovieRecommend from "../../components/DetailPage/MovieRecommen/MovieRecommend";
import Layout from "../../components/Layout/Layout";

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
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <Layout title={movie.title}>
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
                {movie.title}
                {movie.adult && <span className="age-rating">18+</span>}
              </h1>

              <div className="movie-meta">
                <span className="release-year">
                  {new Date(movie.release_date).getFullYear()}
                </span>
                <span className="runtime">{formatRuntime(movie.runtime)}</span>
                <span className="vote-average">
                  ⭐ {movie.vote_average.toFixed(1)} (
                  {movie.vote_count.toLocaleString()} votes)
                </span>
              </div>

              {/* <div className="movie-actions">
              <button className="play-button">▶ Play</button>
              <button className="secondary-button">+ My List</button>
            </div> */}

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
              <a
                href={movie.homepage}
                target="_blank"
                rel="noopener noreferrer"
              >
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

export default Detail;
