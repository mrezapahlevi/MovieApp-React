import { useEffect, useState } from "react";
import "./MovieRecommend.css";
import { getRecommendations, getTrailers } from "../../../api/movieApi";
import { useNavigate } from "react-router-dom";
import MovieItems from "../../MovieItems/MovieItems";

const MovieRecommend = ({ params }) => {
  const { type, id } = params;
  const [recommend, setRecommend] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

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
            <MovieItems movie={movie} />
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
