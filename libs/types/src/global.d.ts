import type { MicroFrontendAPI } from "libs/utils/types";

declare global {
  interface Window {
    hostMicroFrontendApi: MicroFrontendAPI;
    remoteMicroFrontendApi: MicroFrontendAPI;
  }
}

export {};
