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

export type OnboardingStepType = "personas" | "data sources" | "done";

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
  roles: any;
}