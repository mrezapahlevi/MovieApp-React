import api from "./baseApi";

export const getNowPlaying = async () => {
  const response = await api().get("/movie/now_playing");
  return response.data;
};
