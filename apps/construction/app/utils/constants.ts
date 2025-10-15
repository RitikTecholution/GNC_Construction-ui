

export const API_ENDPOINTS = {
  BACKEND: `${process.env.VITE_CW_BACKEND_URL}/backend`,
  PROJECT: `${process.env.VITE_CW_BACKEND_URL}/backend/projects`,
  ARTIFACT: `${process.env.VITE_CW_BACKEND_URL}/backend/proposals/artifact`,
  FILE_CONTENT: `${process.env.VITE_CW_BACKEND_URL}/backend/gcs/get-file-content`,
  PROJECT_FILES: `${process.env.VITE_CW_BACKEND_URL}/backend/projects/{project_id}`,
};

export const STATUS_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
  LOADING: "loading",
};

export const MF_EVENTS = {
  PROCESS_STATUS: "PROCESS_STATUS",
  RECEIVE_WIDGET_DATA: "RECEIVE_WIDGET_DATA",
  GET_PROJECT_DATA: "GET_PROJECT_DATA",
  RECEIVE_PROJECT_DATA: "RECEIVE_PROJECT_DATA",
  GET_WIDGET_DATA: "GET_WIDGET_DATA",
  SEND_ARTIFACT_DATA: "SEND_ARTIFACT_DATA",
  FULLSCREEN_MODE: "FULLSCREEN_MODE",
  ADD_TO_PROJECT: "ADD_TO_PROJECT",
  REMOTE_READY: "REMOTE_READY",
  FEEDBACK_STATUS: "FEEDBACK_STATUS",
  INSTANT_LEARNING_GET_TRIGGER: "INSTANT_LEARNING_GET_TRIGGER",
  INSTANT_LEARNING_RECEIVE_TRIGGER: "INSTANT_LEARNING_RECEIVE_TRIGGER",
  INSTANT_LEARNING_STATUS: "INSTANT_LEARNING_STATUS",
  GET_USER_DETAILS: "GET_USER_DETAILS", // This event is used to trigger the host to send the user details to the respective mode
  RECEIVE_USER_DETAILS: "RECEIVE_USER_DETAILS", //This event will be used to send details from host to mode
  TRIGGER_SUBMODE: "TRIGGER_SUBMODE", // this event is used to trigger the host to execute the sub mode request;
  TRANSFER_SUBMODE_REQUEST: "TRANSFER_SUBMODE_REQUEST", // this event is used by host to transfer the data to the sub mode;
  SWITCH_CURRENT_MODE: "SWITCH_CURRENT_MODE"  // switch mode from dashboard to GNC_PCE
};
export interface ProjectDataRequest {
  projectId: string;
  storeId: string;
  requestStatus: "initiated" | "success" | "failure";
  modeName: string;
}

export interface IMicroFrontendApi {
  dispatch<T>(eventName: string, payload: T): void;
  subscribe<T>(eventName: string, handler: (payload: T) => void): () => void;
  unsubscribe<T>(eventName: string, handler: (payload: T) => void): void;
}

export const DEFAULT_WEBSOCKET_CONFIG = {
  GUEST_SESSION_ID: "ritikDubey@techolution.com-1234",
  ORGANIZATION_NAME: "gnc",
  AI_MODEL: "bestai",
  USER_NAME: "Ritik Dubey",
  USER_EMAIL: "ritik.dubey@techolution.com",
  USER_ID: "0804b20a-2414-40c8-afd1-1bf0703e9d6e",
};

export const ARTIFACT_TITLES = {
  SowTemplateSelectionAgent: "Template Selection",
  MissingInfoAgent: "Information Gap Analysis!",
  SolutionOverviewAgent: "Project's Solution Overview",
  ReactFlowAgent: "Architecture Diagram",
  TechoSOWGenerationAgent: "Statement of Work",
  PsfSowGenerationAgentNew: "Statement of Work",
  CostingAgent: "Cost Estimation",
  //TODO : add for costing artifact
};

export const WIDGET_NAMES = {
  HOME: "home-screen",
  TEMPLATE_SELECTION: "SowTemplateSelectionAgent",
  FORM: "MissingInfoAgent",
  SOLUTION_OVERVIEW: "SolutionOverviewAgent",
  REACT_FLOW: "ReactFlowAgent",
  PSF_SOW: "PsfSowGenerationAgent",
  TECHO_SOW: "TechoSOWGenerationAgent",
  FEEDBACK: "Feedback",
  REDLINES: "SOWRedlineUnderstandingAgent",
  COSTING: "CostingAgent", //"costingassistantcw",
};


export const DEFAULT_BUCKET_NAME = "creative-workspace";

// RBAC related keys to check role 
export const GNC_PCE = "gnc_pce"

export const ADMIN = "admin"

export const DASHBOARD = "dashboard"

