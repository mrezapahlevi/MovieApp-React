import React, { useEffect, useState } from "react";
import "./Genre.css";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import { getGenres } from "../../api/movieApi";

function Genre() {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const params = useParams();
  const { type } = params;

  const getData = async () => {
    setLoading(true);
    try {
      const result = await getGenres({ type });
      setGenres(result.genres);
      console.log("genres", result);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // setGenres(mockGenres.genres);
    getData();
  }, [type]);

  const getRandomColor = () => {
    const r = Math.floor(Math.random() * 256); // Angka acak untuk merah
    const g = Math.floor(Math.random() * 256); // Angka acak untuk hijau
    const b = Math.floor(Math.random() * 256); // Angka acak untuk biru
    return `rgb(${r}, ${g}, ${b})`; // Mengembalikan dalam format rgb()
  };

  // Fungsi untuk menghasilkan gradien acak
  const generateRandomGradient = () => {
    const color1 = getRandomColor();
    const color2 = getRandomColor();
    return `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`; // Gradien dari dua warna acak
  };

  const handleGenreClick = (genreId) => {
    navigate(`/${type}/1/genre/${genreId}`);
  };

  return (
    <Layout title="Genre">
      <div className="genre-page">
        <h1 className="page-title">
          Browse by Genre {type.charAt(0).toUpperCase() + type.slice(1)}
        </h1>

        <div className="genre-grid">
          {genres.length > 0 &&
            genres.map((genre) => (
              <div
                key={genre.id}
                className="genre-card"
                onClick={() => handleGenreClick(genre.id, genre.name)}
              >
                <div className="genre-content">
                  <h2 className="genre-name">{genre.name}</h2>
                  <div
                    className="genre-overlay"
                    style={{
                      background: generateRandomGradient(), // Menerapkan gradien acak
                    }}
                  ></div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </Layout>
  );
}

export default Genre;
