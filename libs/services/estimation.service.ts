// services/EstimationService.ts

import { ApiResponse, ApiWrapper, PaginationList } from "../http/http";
import {
  Estimation,
  EstimationListItem,
  updateEstimationPayload,
} from "./types/estimation.types";

import { toast } from "react-hot-toast";

type EstimationId = string | number;

export class EstimationService {
  private estimationApi: ApiWrapper<Estimation | EstimationListItem>;
  private optionsApi: ApiWrapper<any>;
  private pdfApi: any;
  private evaluationApi: any;

  constructor(baseURL: string) {
    // Base API for estimation operations
    this.estimationApi = new ApiWrapper<Estimation | EstimationListItem>(
      "estimations",
      { baseURL }
    );

    // Separate API for project detail options
    this.optionsApi = new ApiWrapper<any>(
      "estimations/project-details/options",
      { baseURL }
    );

    // pdf download API
    this.pdfApi = new ApiWrapper<any>(`estimations/${12}`, { baseURL });
    this.evaluationApi = new ApiWrapper<Estimation | EstimationListItem>(
      "estimations/evaluate",
      { baseURL }
    );
  }

  // Create a new estimation
  createEstimation = (estimation: Partial<Estimation>) => {
    return this.estimationApi.create(estimation);
  };

  // Update an existing estimation

  updateEstimation = async (
    updateEstimationPayload: updateEstimationPayload
  ) => {
    try {
      const response = await this.estimationApi.update(updateEstimationPayload);
      toast.success("Estimation updated successfully!");
      return response;
    } catch (error) {
      toast.error("Failed to update estimation.");
      console.error("Update estimation error:", error);
      throw error;
    }
  };

  // Get a specific estimation by ID
  findEstimation = (id: EstimationId) => {
    return this.estimationApi.find(id) as Promise<ApiResponse<Estimation>>;
  };

  // Get all estimations
  findAllEstimations = (params?: any) => {
    return this.estimationApi.findAll(params) as Promise<
      ApiResponse<PaginationList<EstimationListItem>>
    >;
  };

  // Delete a specific estimation by ID
  deleteEstimation = (id: EstimationId) => {
    return this.estimationApi.delete(id);
  };

  // Get project detail dropdown options
  getProjectDetailOptions = () => {
    return this.optionsApi.findAll() as Promise<ApiResponse<any>>;
  };

  // Download PDF for a given estimation
  downloadPdf = (id: EstimationId): Promise<Blob> => {
    return this.estimationApi.getFile(`${id}/pdf`);
  };

  // evaluation API
  evaluateEstimation = async (payload: any) => {
    try {
      const response = await this.evaluationApi.create(payload);;
      toast.success("Amount updated successfully!");
      return response;
    } catch (error) {
      toast.error("Failed to update amount.");
      console.error("Update estimation error:", error);
      throw error;
    }
  };
}
