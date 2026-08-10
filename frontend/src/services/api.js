import axios from "axios";
import {
  getUserCredentials,
  setUserCredentials,
  clearUserCredentials,
} from "./authStorage";

const BASE_URL = "http://localhost:8000/api";
// const BASE_URL = "http://192.168.1.10:8000/api";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const userCredentials = getUserCredentials();

    if (userCredentials?.accessToken) {
      config.headers.Authorization = `Bearer ${userCredentials.accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    const isAuthRequest =
      originalRequest.url.includes("/token/") ||
      originalRequest.url.includes("/token/refresh/");

    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      isAuthRequest
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const userCredentials = getUserCredentials();

    if (!userCredentials?.refreshToken) {
      clearUserCredentials();
      window.dispatchEvent(new Event("auth-error"));
      return Promise.reject(error);
    }

    try {
      const { data } = await axios.post(
        `${BASE_URL}/token/refresh/`,
        {
          refresh: userCredentials.refreshToken,
        }
      );

      const updatedUserCredentials = {
        ...userCredentials,
        accessToken: data.access,
      };

      setUserCredentials(updatedUserCredentials);

      originalRequest.headers.Authorization = `Bearer ${data.access}`;

      return api(originalRequest);
    } catch (refreshError) {
      clearUserCredentials();
      window.dispatchEvent(new Event("auth-error"));
      return Promise.reject(refreshError);
    }
  }
);

export default api;
