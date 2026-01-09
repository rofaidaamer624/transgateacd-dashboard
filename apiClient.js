import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://api.transgateacd.com/api",
  headers: {
    Accept: "application/json",
  },
});





// Optional: Request interceptor (جاهز لو احتاجتي Auth بعدين)
apiClient.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Response interceptor (تحسين التعامل مع الأخطاء)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof error.response?.data === "string") {
      console.warn("Non-JSON response received");
    }
    return Promise.reject(error);
  }
);

export default apiClient;
