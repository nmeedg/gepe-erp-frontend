import axios from "axios";

export function getCookie(name: string): string | null {
  const value: string = `; ${document.cookie}`;
  const parts: string[] = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
}

const apiClient = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true,
});

apiClient.interceptors.request.use(
  (config) => {
    const access_token = getCookie("access_token")
    if (access_token) {
      config.headers.Authorization = `Bearer ${access_token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;