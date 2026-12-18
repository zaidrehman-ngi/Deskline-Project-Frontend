import "server-only";
import axios from "axios";
import { getToken } from "./session";

export class ApiError extends Error {
  constructor(
    public status: number,
    public messages: string[],
  ) {
    super(messages.join(", "));
  }
}

const apiClient = axios.create({
  baseURL: process.env.API_URL,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await getToken();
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
        Array.isArray(message) ? message : [message ?? error.message],
      );
    }
    throw error;
  },
);

export default apiClient;
