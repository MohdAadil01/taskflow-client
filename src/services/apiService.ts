import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const apiService = axios.create({
  baseURL: BASE_URL,
});

apiService.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiService;
