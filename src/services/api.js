import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9000/api/v1",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: interceptors (very useful later)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalize error
    return Promise.reject(error.response?.data || { message: error.message });
  },
);

export default api;
