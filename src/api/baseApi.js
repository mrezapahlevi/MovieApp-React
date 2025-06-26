import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3/";
const API_KEY = import.meta.env.VITE_BASE_API_URL;
export const POSTER_URL = "https://image.tmdb.org/t/p/w780";
export const BACKDROP_URL = "https://image.tmdb.org/t/p/w1280";

const api = () =>
  axios.create({
    baseURL: BASE_URL,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    params: {
      // language: "ja-JP",
      include_adult: true,
    },
  });

export default api;
