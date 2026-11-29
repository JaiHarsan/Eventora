import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const rawAllowedDomains =
  import.meta.env.VITE_ALLOWED_API_DOMAINS ?? "http://localhost:5000";

// Parse comma-separated domains into exact origins (protocol + host + port)
const allowedOrigins = rawAllowedDomains
  .split(",")
  .map((domain) => domain.trim())
  .filter(Boolean)
  .reduce((origins, domain) => {
    try {
      origins.push(new URL(domain).origin);
    } catch {
      // Ignore malformed domain entries
    }
    return origins;
  }, []);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor: validate target origin against the whitelist
api.interceptors.request.use(
  (config) => {
    if (allowedOrigins.length === 0) {
      return Promise.reject(
        new Error("Request blocked: no trusted API domains are configured.")
      );
    }

    let targetOrigin;
    try {
      const base = config.baseURL || API_BASE_URL;
      targetOrigin = new URL(config.url || "", base).origin;
    } catch {
      return Promise.reject(new Error("Request blocked: invalid request URL."));
    }

    if (!allowedOrigins.includes(targetOrigin)) {
      return Promise.reject(
        new Error(`Request blocked: ${targetOrigin} is not an allowed domain.`)
      );
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle API errors consistently
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unexpected API error occurred.";

    console.error("API Error:", message);
    return Promise.reject(new Error(message));
  }
);

export default api;
