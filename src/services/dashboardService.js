import api from "./api";

export const getDashboardStatistics = async () => {
  const response = await api.get("/statistics/dashboard");

  return response.data;
};