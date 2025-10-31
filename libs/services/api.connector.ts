import axios from "axios";
import { useAuthStore } from "@libs/store";

export const axiosInstance = axios.create({});

const handleUnauthorized = () => {
    window.location.href = "/dashboard"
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

export const apiConnector = async (
  method: string,
  url: string,
  bodyData?: unknown,
  headers?: Record<string, string>,
  params?: Record<string, unknown>
) => {
  // Function to wait for token to be available
  const getAuthToken = async (): Promise<string | null> => {
    let attempts = 0;
    const maxAttempts = 10;
    const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

    let token: string | null = null;

    while (!token && attempts < maxAttempts) {
      const { user } = useAuthStore.getState();
      token = user?.accessToken || null;
      console.log("UserAuth for Global macro", user);
      

      if (!token) {
        attempts++;
        await delay(100); // wait 100ms before checking again
      }
    }

    if (!token) {
      console.warn("Authorization token not available after retries.");
    }

    return token;
  };

  const token = await getAuthToken();

  return axios({
    method: method,
    url: url,
    data: bodyData,
    headers: {
      ...headers,
      Authorization: token ? `Bearer ${token}` : undefined,
    },
    params: params,
  });
};

