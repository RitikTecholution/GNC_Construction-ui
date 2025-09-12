

// services/EstimationService.ts

import { ApiResponse, ApiWrapper, PaginationList } from "../http/http";
import { Estimation, EstimationListItem, updateEstimationPayload } from "./types/estimation.types";

type EstimationId = string | number;

export class EstimationService {
  private estimationApi: ApiWrapper<Estimation | EstimationListItem>;
  private optionsApi: ApiWrapper<any>;

  constructor(baseURL: string) {
    // Base API for estimation operations
    this.estimationApi = new ApiWrapper<Estimation | EstimationListItem>("estimations", { baseURL });

    // Separate API for project detail options
    this.optionsApi = new ApiWrapper<any>("estimations/project-details/options", { baseURL });
  }

  // Create a new estimation
  createEstimation = (estimation: Partial<Estimation>) => {
    return this.estimationApi.create(estimation);
  };

  // Update an existing estimation
  updateEstimation = (updateEstimationPayload: updateEstimationPayload) => {
    return this.estimationApi.update(updateEstimationPayload);
  };

  // Get a specific estimation by ID
  findEstimation = (id: EstimationId) => {
    return this.estimationApi.find(id) as Promise<ApiResponse<Estimation>>;
  };

  // Get all estimations
  findAllEstimations = (params?: any) => {
    return this.estimationApi.findAll(params) as Promise<ApiResponse<PaginationList<EstimationListItem>>>;
  };

  // Delete a specific estimation by ID
  deleteEstimation = (id: EstimationId) => {
    return this.estimationApi.delete(id);
  };

  // Get project detail dropdown options
  getProjectDetailOptions = () => {
    return this.optionsApi.findAll() as Promise<ApiResponse<any>>;
  };
}

