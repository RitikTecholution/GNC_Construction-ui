import React, { useEffect, useState } from "react";
import { PrimeProvider } from "@libs/ui";
import DynamicRouter from "./routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { useModeDataStore } from "@libs/store";
import { RoleInitializer } from "./role-Initializer";

declare global {
  interface Window {
    hostMicroFrontendApi?: any;
  }
}

export default function RemoteConstructionSchedularApp(): JSX.Element {
  const [widgetToOpen, setWidgetToOpen] = useState<string | null>("home-screen");
  const [sessionId, setSessionId] = useState(`schedular-session-${uuidv4()}`);
  const [projectId, setProjectId] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [projectContext, setProjectContext] = useState<any>({});
  
  const mfApi = typeof window !== 'undefined' ? window.hostMicroFrontendApi : undefined;
  const queryClient = new QueryClient();
  const { artifactContext, setArtifactContext } = useModeDataStore();

  useEffect(() => {
    // Initialize any micro frontend setup here if needed
    // This is a placeholder for future micro frontend integration
    console.log("Construction Schedular app initialized");
  }, [sessionId, projectContext]);
  
  return (
    <QueryClientProvider client={queryClient}>
      <PrimeProvider>
        <RoleInitializer>
          <DynamicRouter />
        </RoleInitializer>
      </PrimeProvider>
      <Toaster />
    </QueryClientProvider>
  );
}