import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

let activeRequests = 0;
let loaderStartTime = 0;
const MIN_LOADER_DISPLAY_TIME = 300; // Minimal waktu loader ditampilkan (ms)

/**
 * Fungsi untuk menyiapkan interceptor Axios.
 * Ini harus dipanggil sekali di root komponen (misalnya App.jsx)
 * setelah LoadingContext tersedia.
 *
 * @param {Function} startLoading Fungsi untuk memulai loader global
 * @param {Function} stopLoading Fungsi untuk menghentikan loader global
 */
export const setupApiInterceptors = (startLoading, stopLoading) => {
  // Interceptor untuk menambahkan token dan memulai loader
  api.interceptors.request.use(
    (config) => {
      // Logic loader
      activeRequests++;
      if (activeRequests === 1) { // Hanya mulai loader jika ini request pertama
        loaderStartTime = Date.now();
        startLoading(); // Panggil fungsi dari LoadingContext
      }

      // Logic token
      const token = localStorage.getItem("authToken");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      // Logic loader (jika request gagal sebelum dikirim)
      activeRequests--;
      if (activeRequests === 0) {
        const elapsedTime = Date.now() - loaderStartTime;
        if (elapsedTime < MIN_LOADER_DISPLAY_TIME) {
          setTimeout(() => stopLoading(), MIN_LOADER_DISPLAY_TIME - elapsedTime);
        } else {
          stopLoading();
        }
      }
      return Promise.reject(error);
    }
  );

  // Interceptor untuk menangani respon (error/sukses) dan menghentikan loader
  api.interceptors.response.use(
    (response) => {
      // Logic loader
      activeRequests--;
      if (activeRequests === 0) {
        const elapsedTime = Date.now() - loaderStartTime;
        if (elapsedTime < MIN_LOADER_DISPLAY_TIME) {
          setTimeout(() => stopLoading(), MIN_LOADER_DISPLAY_TIME - elapsedTime);
        } else {
          stopLoading();
        }
      }
      return response;
    },
    async (error) => {
      const originalRequest = error.config;

      // Logic loader (jika ada error response)
      activeRequests--;
      if (activeRequests === 0) {
        const elapsedTime = Date.now() - loaderStartTime;
        if (elapsedTime < MIN_LOADER_DISPLAY_TIME) {
            setTimeout(() => stopLoading(), MIN_LOADER_DISPLAY_TIME - elapsedTime);
        } else {
            stopLoading();
        }
      }

      // Logic error 401
      if (error.response?.status === 401 && !originalRequest._isRetry) {
        originalRequest._isRetry = true;
        // console.log("401 Unauthorized. User might be logged out.");
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
      }
      return Promise.reject(error);
    }
  );
};

export default api;