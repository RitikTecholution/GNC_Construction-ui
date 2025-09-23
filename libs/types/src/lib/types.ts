/* eslint-disable @typescript-eslint/no-explicit-any */
export interface CommandValue {
  function: string;
  val: any;
}
export interface ChatMessageType {
  sender: "user" | "assistant";
  message: string[];
  timestamp: string;
}
export interface ChatMessage {
  message: string;
  messageId: string;
  widgetName: string;
  action: string;
  chatHistory?: ChatMessageType[];
}
export interface ParsedCommand {
  widget: string;
  value: CommandValue;
  status: "started" | "loading" | "success" | "error";
  id: string;
}

export interface WidgetEvent {
  function: string;
  val: any;
  id: string;
  chatHistory?: ChatMessageType[];
}

export interface StatusUpdate {
  id: string;
  status: "started" | "loading" | "success" | "error";
}

export interface ChatUpdate {
  id: string;
  widget: string;
  eventName: string;
  status: string;
  fromWidget: boolean;
  shallMessageReplace?: boolean;
  msgFromWidget?: {
    query: string;
    response: string; // for only RTE its a string, for others it can be any
  };
  isLoadingEvent?: boolean;
}

export interface Message {
  type: "user" | "system" | "widget";
  content: string;
  id: string;
  status?: "started" | "loading" | "success" | "error";
  msgFromWidget?: {
    query?: string;
    response: string; // for only RTE its a string, for others it can be any
  };
}

export interface WidgetMessage {
  id: string;
  eventName: string;
  widgetName: string;
  widgetFunction: string;
  widgetStatus: string;
  fromWidget?: boolean;
  shallMessageReplace?: boolean;
  isLoadingEvent?: boolean;
  msgFromWidget?: {
    query?: string;
    response: string; // for only RTE its a string, for others it can be any
  };
}

// export interface ArtifactContextOld {
//   messageId: string;
//   artifactData: {
//     id: string; // UUID
//     artifactTitle: string; //ARTIFACT_TITLES[agentName]
//     artifactSubTitle: string;
//     artifactData: any;
//     modeName: string;
//     widgetName: string; // Agent's name
//     userEmail: string;
//     projectId: string;
//   }
// }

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

export interface ModeFullscreenRequest {
  modeFullscreen: boolean;
  modeName: string;
  widgetName?: string;
}

export interface AddToProjectRequest {
  addToProject: boolean;
  modeName: string;
  widgetName?: string;
}

export interface FeedbackRequest {
  feedbackData: {
    originalContent?: string;
    suggestedReplacement?: string;
    applyTo?: string;
    whenToApply?: string;
    whenNotToApply?: string;
    additionalData?: any;
  };
  modeName: string;
  modeAssistantName: string;
  widgetName?: string;
}

export interface InstantLearningGetRequest {
  id: string;
  modeName: string;
  requestStatus: "initiated" | "success" | "failure";
}

export interface InstantLearningData {
  instantLearningData: {
    oldTexts: string[];
    newTexts: string[];
  };
  modeName: string;
  modeAssistantName: string;
  widgetName?: string;
}
export interface InstantLearningReceiveRequest {
  id: string;
  modeName: string;
  requestStatus: "initiated" | "success" | "failure";
  data: InstantLearningData | null;
}

export interface User {
  _id: string;
  email: string;
  accessToken: string; // access token for App Sec auth
  firstname: string;
  lastname: string;
  userValidity: string;
  deviceId: string;
  provider: Provider;
  iat: number;
  exp: number;
  jti: string;
  phone?: number; // Phone number appears in the JWT, but not consistently in all parts of the data.
}

export interface Provider {
  provider: string;
  type: string;
  providerAccountId: string;
  access_token: string; //access token for google services
  expires_at: number;
  refresh_token: string; //refresh token for google services
  scope: string;
  token_type: string;
  id_token: string;
  name: string;
  email: string;
  picture: string;
  sub: string;
  deviceId: string;
}

export interface ResponseData {
  user: User;
  expires: string;
  deviceId: string;
}

export interface CWUser {
  _id: string;
  appsec_id: string;
  email: string;
  user_name: string;
  access_scopes: string;
  persona: string[]; // Adjust type if you have a specific structure for persona
  conversations: string[];
}

export type OnboardingStepType = "personas" | "data sources" | "done";

export interface UserDetailsRequest {
  modeName: string;
}
