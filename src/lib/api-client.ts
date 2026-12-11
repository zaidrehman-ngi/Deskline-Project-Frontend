import "server-only";
import axios from "axios";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

const apiClient = axios.create({
  baseURL: process.env.API_URL,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = process.env.API_TOKEN;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response) {
      const message = error.response.data?.message;
      throw new ApiError(
        error.response.status,
        Array.isArray(message)
          ? message.join(", ")
          : (message ?? error.message),
      );
    }
    throw error;
  },
);

export default apiClient;
