import api from "./baseApi";

export const getNowPlaying = async (params = {}) => {
  const { pages } = params;
  const url = `/movie/now_playing`;
  const response = await api().get(url);
  return response.data;
};

export const getTrending = async (params = {}, query = {}) => {
  const { type, time } = params;
  const url = `/trending/${type}/${time}`;
  const response = await api().get(url, {
    params: query,
  });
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

export const getGenres = async (params) => {
  const { type } = params;
  const response = await api().get(`/genre/${type}/list`);
  return response.data;
};

export const getDiscover = async (params, query) => {
  const { type } = params;
  const response = await api().get(`/discover/${type}`, {
    params: query,
  });
  return response.data;
};
export const getSearch = async (params, query) => {
  const { type } = params;
  const { search, page } = query;
  const response = await api().get(`/search/${type}`, {
    params: { query: search, page },
  });
  return response.data;
};

export const getPeople = async (params) => {
  const { page } = params;
  const response = await api().get(`/trending/person/day`, {
    params: { page },
  });
  return response.data;
};
