import axios from "axios";

const rawBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  "https://orvexlian-website.onrender.com/api/";

const normalizedBaseUrl = rawBaseUrl.endsWith("/")
  ? rawBaseUrl
  : `${rawBaseUrl}/`;

const API = axios.create({
  baseURL: normalizedBaseUrl,
});

// 🔐 REQUEST INTERCEPTOR (Attach Token)
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🔁 RESPONSE INTERCEPTOR (Handle Errors)
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      console.log("Unauthorized - redirecting to login");

      // Optional: clear tokens
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default API;