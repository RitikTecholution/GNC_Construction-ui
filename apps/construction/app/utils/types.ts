import { MessageType } from "graphql-ws";

export type ProposalsStatus = {
  success: boolean;
  message?: string;
  actionType: string;
  context?: any;
};

export type ProjectContextData = {
  [stepName: string]: any;
};

export type Step = {
  name: string;
  label: string;
  completed: boolean;
};

export interface StatusMessageData {
  artifactData: {
    id: string;
    artifactTitle: string;
    artifactSubTile?: string;
    artifactData: any;
    modeName: string;
    widgetName: string;
  };
}

export interface StatusMessage {
  messageType: string;
  message: string;
  data?: StatusMessageData;
  messageId: string;
  time: Date;
  isReadyToPersist?: boolean;
  modeName?: string;
  isThinking?: boolean;
  thinkingResponse?: any;
  isStreamEnd?: boolean;
}

export interface MessageRequest {
  messageId: string;
  message: string;
  chatHistory: any[];
  projectId?: string;
  userEmail?: string;
}

export interface widgetDataRequestInterface {
  widget: string;
  mode: string;
  project_id: string;
  storeId: string;
}

export interface widgetDataResponseInterface {
  projectId: string;
  storeId: string;
  requestStatus: string;
  modeName: string;
  data: Blob | null;
}

export interface RemotePersistedData {
  projectId: string;
  storeId: string;
  requestStatus: string;
  modeName: string;
  data: Blob | null;
}

export interface ArtifactData {
  id: string;
  artifactTile: string;
  artifactSubTile?: string;
  artifactData: any;
  modeName: string;
  widgetName?: string;
}

export interface AIResponse {
  content: string;
  format?: string;
  type?: string;
  data?: any;
}

export interface MicroFrontendAPI {
  dispatch: (event: string, data: any) => void;
  subscribe: <T>(event: string, callback: (data: T) => void) => () => void;
}

export interface StreamResponse {
  role: string;
  content: string;
  orchestratorAndAgentsMessages: any[];
  time: Date;
  requestId: string;
  citations?: any[];
  annotations?: any[];
  resourceId?: string;
  citationDisplayType?: string;
}

export interface ProjectData {
  context?: any;
  files?: {
    fileList: string[];
    combinedContent: string;
  };
}

export interface AuthUser {
  name: string;
  email: string;
  picture: string;
}

export interface FeedbackCardType {
  index: number;
  title: string;
  label: string;
  understanding: string;
  tags?: string[];
  status?: string;
  feeedbackBy?: string;
}

export type Comment = {
  author: string;
  content: string;
  deleted: boolean;
  id: string;
  timeStamp: number;
  type: "comment";
};

export type Thread = {
  comments: Array<Comment>;
  id: string;
  quote: string;
  type: "thread";
};

export type Comments = Array<Thread | Comment>;

export type RedlinesAiResponse = {
  ai_understanding: string;
  changes: Change[];
  required: string;
  description: string;
};

export type Change = {
  original_content: string;
  updated_content: string;
};

export interface ArtifactContext {
  messageId?: string;
  artifactId: string;
  artifactTitle: string; //ARTIFACT_TITLES[agentName]
  artifactSubTitle?: string;
  artifactData: {
    content?: string;
    format?: "text" | "html";
    formData?: string;
    formHeaders?: string;
    template?: string;
    flowData?: string;
    costingData?: any; // for Costing
    cellStyles?: any; // for Costing
    mergedCells?: any; // for Costing
  };
  modeName: string;
  widgetName: string; // Agent's name
  userEmail: string; // current logged in user
  projectId?: string;
  status?: "Pending" | "Approved";
  optionalData?: any;
  feedback?: any; // Change to incorporate structure
  comments?: any; // Change to incorporate structure
}