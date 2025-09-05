import { useEffect, useState } from "react";
import "./MovieVideos.css";
import { getTrailers } from "../../../api/movieApi";
import Loading from "../../Loading/Loading";

const MovieVideos = ({ params }) => {
  const { type, id } = params;
  const [activeVideo, setActiveVideo] = useState(null);
  const [videos, setVideos] = useState(null);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    setLoading(true);
    try {
      const result = await getTrailers({ type, id });
      setVideos(result);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const youtubeVideos = videos?.results?.filter(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );

  if (youtubeVideos?.length === 0) {
    return null;
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <div id="movie-video" className="videos-section">
      <h2 className="section-title">Trailers</h2>

      {/* Video utama yang diputar */}
      {activeVideo ? (
        <div className="featured-video">
          <div className="video-container">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${activeVideo.key}?autoplay=1`}
              title={activeVideo.name}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="video-info">
            <h3 className="video-title">{activeVideo.name}</h3>
            <div className="video-meta">
              {activeVideo.official && (
                <span className="official-tag">Official</span>
              )}
              <span className="video-date">
                {new Date(activeVideo.published_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="featured-video">
          <div className="video-container">
            {youtubeVideos?.length > 0 && (
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${youtubeVideos[0].key}`}
                title={youtubeVideos[0].name}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </div>
          <div className="video-info">
            {youtubeVideos?.length > 0 && (
              <>
                <h3 className="video-title">{youtubeVideos[0].name}</h3>
                <div className="video-meta">
                  {youtubeVideos[0].official && (
                    <span className="official-tag">Official</span>
                  )}
                  <span className="video-date">
                    {new Date(
                      youtubeVideos[0].published_at
                    ).toLocaleDateString()}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Daftar video lainnya */}
      <div className="video-list">
        {youtubeVideos?.map((video) => (
          <div
            key={video.id}
            className={`video-thumbnail ${
              activeVideo?.id === video.id ? "active" : ""
            }`}
            onClick={() => setActiveVideo(video)}
          >
            <div className="thumbnail-image">
              <img
                src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
                alt={video.name}
              />
              <div className="play-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="white"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            <div className="thumbnail-info">
              <h4 className="thumbnail-title">{video.name}</h4>
              <div className="thumbnail-meta">
                {video.official && (
                  <span className="official-tag">Official</span>
                )}
                <span className="thumbnail-type">{video.type}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieVideos;
