import axios from "axios";
const API_BASE_URL = "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const restaurantAPI = {
  create: async (name) => {
    const response = await api.post("/restaurants", { name });
    return response.data;
  },
};

export const salesAPI = {
  add: async (saleData) => {
    const response = await api.post("/sales", saleData);
    return response.data;
  },
  getSummary: async (restaurantId) => {
    const response = await api.get("/sales/summary", {
      params: { restaurant_id: restaurantId },
    });
    return response.data;
  },
};

export default api;

