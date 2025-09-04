// services/estimationServiceInstance.ts

import { EstimationService } from "@libs/services";


export const estimationService = new EstimationService(
   "http://34.56.251.238/api/pce" // TODO: add from environments 
);
