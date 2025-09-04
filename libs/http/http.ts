import axios, { AxiosInstance, AxiosResponse } from "axios";

interface ApiWrapperConfig {
  baseURL: string;
  headers?: Record<string, string>;
}

export interface ApiResponse<T> {
  data: T | T[];
}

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
  async create(data: Partial<T>): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> =
      await this.axiosInstance.post(`/${this.resource}`, data);
    return response.data;
  }

  // Update a resource by id
  async update(id: string | number, data: Partial<T>): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> =
      await this.axiosInstance.put(`/${this.resource}/${id}`, data);
    return response.data;
  }

  // Find a resource by id
  async find(id: string | number): Promise<ApiResponse<T>> {
    const response: AxiosResponse<ApiResponse<T>> =
      await this.axiosInstance.get(`/${this.resource}/${id}`);
    return response.data;
  }

  // Find all resources (optionally can add query params later)
  async findAll(): Promise<ApiResponse<T>[]> {
    const response: AxiosResponse<ApiResponse<T>[]> =
      await this.axiosInstance.get(`/${this.resource}`);
    return response.data;
  }

  // Delete a resource by id
  async delete(id: string | number): Promise<void> {
    await this.axiosInstance.delete(`/${this.resource}/${id}`);
  }
}
