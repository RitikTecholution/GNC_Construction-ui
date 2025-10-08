// services/estimationServiceInstance.ts

import { EstimationService } from "@libs/services";
const BASE_URL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

export const estimationService = new EstimationService(
   BASE_URL 
);
