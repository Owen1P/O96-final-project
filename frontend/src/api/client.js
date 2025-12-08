// src/api/client.js
import axios from "axios";

const apiClient = axios.create({
  // In dev: use VITE_API_BASE_URL ( set it to http://localhost:3000/api)
  // In prod: fall back to /api so NGINX can proxy.
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("o96_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
