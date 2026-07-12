import api from "./api";

export const getRecentSurveys = async () => {
  const response = await api.get("/history/recent");
  return response.data;
};