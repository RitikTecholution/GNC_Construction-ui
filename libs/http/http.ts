import axios, { AxiosInstance, AxiosResponse } from "axios";
import toast from "react-hot-toast";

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

export class ApiWrapper<T> {
  private axiosInstance: AxiosInstance;
  private resource: string;

  constructor(resource: string, config: ApiWrapperConfig) {
    this.resource = resource;
    this.axiosInstance = axios.create({
      baseURL: config.baseURL,
      headers: config.headers,
    });
  }

  // Create a new resource
  async create(data: Partial<T>): Promise<ApiResponse<any>> {
    const response: AxiosResponse<ApiResponse<any>> =
      await this.axiosInstance.post(`/${this.resource}`, data);
    return response.data;
  }

  // Update a resource by id
  async update(data: Partial<T>): Promise<ApiResponse<T>> {
  // Show loading toast
  const toastId = toast.loading("Updating estimation...");

  try {
    const response: AxiosResponse<ApiResponse<T>> =
      await this.axiosInstance.patch(`/${this.resource}`, data);

    // Update toast on success
    toast.success("Estimation updated successfully!", { id: toastId });

    return response.data;
  } catch (error) {
    // Update toast on error
    toast.error("Failed to update estimation", { id: toastId });
    throw error;
  }
}


  // Find a resource by id
  async find(id: string | number): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> =
      await this.axiosInstance.get(`/${this.resource}/${id}`);
    return response.data;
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
}
