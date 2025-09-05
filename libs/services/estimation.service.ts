// services/EstimationService.ts

import { ApiResponse, ApiWrapper, PaginationList } from "../http/http";
import { Estimation, EstimationListItem } from "./types/estimation.types";

type EstimationId = string | number;

export class EstimationService {
  private api: ApiWrapper<Estimation | EstimationListItem>;

  constructor(baseURL: string) {
    this.api = new ApiWrapper<Estimation | EstimationListItem>("estimations", { baseURL });
  }

  // Create a new estimation
  createEstimation = (estimation: Partial<Estimation>) => {
    return this.api.create(estimation);
  };

  // Update an existing estimation
  updateEstimation = (id: EstimationId, data: Partial<Estimation | any> = { payload: "John Updated" }) => {
    return this.api.update(id, data);
  };

  // Get a specific estimation by ID
  findEstimation = (id: EstimationId) => {
   
    return this.api.find(id) as  Promise<ApiResponse<Estimation>>;
  };

  // Get all estimations
  findAllEstimations = (params:any) => {
    return this.api.findAll(params) as Promise<ApiResponse<PaginationList<EstimationListItem>>>;
  };

  // Delete a specific estimation by ID
  deleteEstimation = (id: EstimationId) => {
    return this.api.delete(id);
  };
}

