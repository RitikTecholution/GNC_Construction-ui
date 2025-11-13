import axios, { AxiosInstance, AxiosResponse } from "axios";
import { useAuthStore } from "@libs/store";

interface ApiWrapperConfig {
  baseURL: string;
  headers?: Record<string, string>;
}

export type ApiResponse<T> = {
  data: T;
};

export type MetaData = {
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
};

export type PaginationList<T> = { items: T[]; meta: MetaData };
// class based component for API interactions

export class ApiWrapper<T> {
  private axiosInstance: AxiosInstance;
  private resource: string;

  constructor(resource: string, config: ApiWrapperConfig) {
    this.resource = resource;
    this.axiosInstance = axios.create({
      baseURL: config.baseURL,
      headers: config.headers,
    });

    // Add a request interceptor to attach the auth token:
    this.axiosInstance.interceptors.request.use(
      async (requestConfig) => {
        // Wait for the token to be available in Zustand or sessionStorage
        let attempts = 0;
        const maxAttempts = 10;
        const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

        let token: string | null = null;

        while (!token && attempts < maxAttempts) {
          const { user } = useAuthStore.getState();
          token = user?.accessToken || sessionStorage.getItem("csrf");

          if (!token) {
            attempts++;
            await delay(100); // wait 100ms before checking again
          }
        }

        if (token) {
          requestConfig.headers["Authorization"] = `Bearer ${token}`;
        } else {
          console.warn("Authorization token not available after retries.");
        }

        //  Add Cache-Control headers globally
        requestConfig.headers["Cache-Control"] =
          "no-store, no-cache, must-revalidate, max-age=0";
        // requestConfig.headers["Pragma"] = "no-cache"; // optional, for legacy browsers
        // requestConfig.headers["Expires"] = "0"; // optional

        return requestConfig;
      },
      (error) => Promise.reject(error)
    );

    // Adding a response interceptor to handle 401 errors
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response && error.response.status === 401) {
          // Call /me API to refresh accessToken
          try {
            const BASE_URL = process.env.VITE_APPSEC_URL || "";
            const res = await fetch(`${BASE_URL}/api/user/me`, {
              method: "GET",
              credentials: "include",
              cache: "no-store",
            });
            if (res.ok) {
              const data = await res.json();
              if (data.accessToken) {
                const { setAccessToken } =
                  require("@libs/store").useAuthStore.getState();
                setAccessToken(data.accessToken);
                sessionStorage.setItem("pce_token", data.accessToken);
              }
            }
          } catch (err) {
            console.error("Failed to refresh accessToken via /me", err);
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Create a new resource
  async create(data: Partial<T>): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> =
      await this.axiosInstance.post(`/${this.resource}`, data);
    return response.data;
  }

  // Update a resource by id
  async update(data: Partial<T>): Promise<ApiResponse<T>> {
    const response = await this.axiosInstance.patch(`/${this.resource}`, data);

    return response.data;
  }

  // Find a resource by id
  async find(id: string | number): Promise<ApiResponse<T>> {
    const params = new URLSearchParams(window.location.search);
    const isEditParam = params.get("isEdit");
    const isEdit = isEditParam === "true";
    if (isEdit) {
      const baseURL = process.env.VITE_ELLM_SERVICE_BASE_URL || "";
      const response: AxiosResponse<ApiResponse<T>> =
        await this.axiosInstance.get(
          `${baseURL}/utility/rag-agent/edited-metadata?estimation_number=${id}&chatbot_id=5fd5629b-5000-457b-b9f7-56e34d6d3148`
        );
      return response.data;
    } else {
      const response: AxiosResponse<ApiResponse<T>> =
        await this.axiosInstance.get(`/${this.resource}/${id}`);
      return response.data;
    }
  }

  // Find all resources (optionally can add query params later)
  async findAll(params?: any): Promise<ApiResponse<PaginationList<T>>> {
    const response: AxiosResponse<ApiResponse<PaginationList<T>>> =
      await this.axiosInstance.get(`/${this.resource}`, { params });
    return response.data;
  }

  // Delete a resource by id
  async delete(id: string | number): Promise<void> {
    await this.axiosInstance.delete(`/${this.resource}/${id}`);
  }

  // Download pdf file (e.g., PDF)
  async getFile(endpoint: string): Promise<Blob> {
    const response = await this.axiosInstance.get(
      `/${this.resource}/${endpoint}`,
      {
        responseType: "blob",
        headers: {
          Accept: "application/pdf",
        },
      }
    );

    return response.data; // This is the Blob
  }
}
