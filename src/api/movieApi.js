import api from "./baseApi";

export const getNowPlaying = async () => {
  const response = await api().get("/movie/now_playing");
  return response.data;
};

export const getTrending = async (params) => {
  const { type, time } = params;
  const response = await api().get(`/trending/${type}/${time}`);
  return response.data;
};

export const getDetail = async (params) => {
  const { type, id } = params;
  console.log(params);
  const response = await api().get(`/${type}/${id}`);
  return response.data;
};
export const getRecommendations = async (params) => {
  const { type, id } = params;
  console.log(params);
  const response = await api().get(`/${type}/${id}/recommendations`);
  return response.data;
};

export const getCredits = async (params) => {
  const { type, id } = params;
  console.log(params);
  const response = await api().get(`/${type}/${id}/credits`);
  return response.data;
};

export const getTrailers = async (params) => {
  const { type, id } = params;
  console.log(params);
  const response = await api().get(`/${type}/${id}/videos`);
  return response.data;
};

export const getPopulars = async (params) => {
  const { type } = params;
  console.log(params);
  const response = await api().get(`/${type}/popular`);
  return response.data;
};
export const getUpcomings = async () => {
  // const { type } = params;
  // console.log(params);
  const response = await api().get(`/movie/upcoming`);
  return response.data;
};
