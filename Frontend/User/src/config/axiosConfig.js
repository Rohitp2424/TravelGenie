import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/user/v1",
  headers: {
    "Content-Type": "application/json"
  }
});

const getStoredToken = () => {
  const candidates = [
    localStorage.getItem("token"),
    localStorage.getItem("jwt"),
    localStorage.getItem("jwtToken"),
    localStorage.getItem("accessToken"),
    localStorage.getItem("authToken")
  ];

  return candidates.find(Boolean) || null;
};

const getTokenPrefix = () => {
  const storedType = localStorage.getItem("tokenType") || localStorage.getItem("token_type") || "Bearer";
  return storedType && storedType.toLowerCase().includes("bearer") ? "Bearer" : storedType || "Bearer";
};

// Request Interceptor
API.interceptors.request.use(
  (config) => {
    const token = getStoredToken();

    if (token) {
      const normalizedToken = token.startsWith("Bearer ") ? token : `${getTokenPrefix()} ${token}`;

      config.headers = {
        ...config.headers,
        Authorization: normalizedToken
      };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
API.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("jwt");
      localStorage.removeItem("jwtToken");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("authToken");
      localStorage.removeItem("email");

      alert("Session Expired. Please login again.");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default API;