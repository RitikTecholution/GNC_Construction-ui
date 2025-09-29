import { AxiosRequestHeaders, Method } from "axios";
import axios from "axios";
import { useAuthStore } from "@libs/store";
export const axiosInstance = axios.create({});
  const { user } = useAuthStore.getState();
const handleUnauthorized = () => {
    window.location.href = "/home";
};

// API Connector for making API calls
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Redirect to auth handler
      handleUnauthorized();
    }
    return Promise.reject(error);
  }
);

export const apiConnector = (
  method: Method,
  url: string,
  bodyData?: object | null,
  headers?: AxiosRequestHeaders,
  params?: string | object,
) => {
  return axiosInstance({
    method,
    url,
    data: bodyData ?? null,
    headers: sessionStorage.getItem('token')
      ? {
          ...headers,
          Authorization: `Bearer ${user?.accessToken || sessionStorage.getItem('csrf')}`,
        }
      : headers ?? undefined,
    params: params ?? undefined,
  });
};
