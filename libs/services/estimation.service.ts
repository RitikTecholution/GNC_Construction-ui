// import { ApiWrapper } from "../http/http";
// import { Estimation } from "./types/estimation.types";

// type EstimationId = string | number;

// let EstimationApi: ApiWrapper<Estimation | any>;

// export const initService = (baseURL: string) => {
//   EstimationApi = new ApiWrapper<Estimation | any>("estimations", {
//     baseURL:baseURL,
//   });
// };

// // Create
// export const newEstimation = async (estimation: Estimation) => {
//   return await EstimationApi.create(estimation);
// };

// // Update
// export const updateEstimation = async (id: EstimationId) => {
//   return await EstimationApi.update(id, {
//     payload: "John Updated",
//   });
// };

// // Find one Estimation by ID
// export const findEstimation = async (id: EstimationId) => {
//     console.log(EstimationApi)
//   return await EstimationApi.find(id);
// };

// // Find all Estimations
// export const findAllEstimations = async () => {
//   return await EstimationApi.findAll();
// };

// // Delete an Estimation by ID
// export const deleteEstimation = async (id: EstimationId) => {
//   return await EstimationApi.delete(id);
// };


// services/EstimationService.ts

import { ApiWrapper } from "../http/http";
import { Estimation } from "./types/estimation.types";

type EstimationId = string | number;

export class EstimationService {
  private api: ApiWrapper<Estimation | any>;

  constructor(baseURL: string) {
    this.api = new ApiWrapper<Estimation | any>("estimations", { baseURL });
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
    console.log('here')
    return this.api.find(id);
  };

  // Get all estimations
  findAllEstimation = () => {
    return this.api.findAll();
  };

  // Delete a specific estimation by ID
  deleteEstimation = (id: EstimationId) => {
    return this.api.delete(id);
  };
}

