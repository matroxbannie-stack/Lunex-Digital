import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Unified token getter (single login system now)
const getToken = () =>
  localStorage.getItem("lunex_user_token") ||
  localStorage.getItem("lunex_token");

// ---- Main instance (public + admin actions) ----
const API = axios.create({ baseURL });
API.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ---- User instance (auth pages) ----
export const userApi = axios.create({ baseURL });
userApi.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
