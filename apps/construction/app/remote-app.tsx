import React, { useEffect, useRef, useState } from "react";
// Use remote-only tailwind (no base) to avoid host CSS override
import "./styles/tailwind-remote.css";
import { PrimeProvider } from "@libs/ui";
import { RouterProvider } from "react-router-dom";
// import { router } from "./routes";
import DynamicRouter from "./routes";
// import "tailwindcss/tailwind.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { useModeDataStore } from "@libs/store";
// import { ProjectContextData } from 'libs/utils/types';
import { ProjectContextData } from "./utils/types";
// import { setupMicroFrontend } from '@libs/utils';
import { setupMicroFrontend } from "./utils/mfSetup";
import { RoleInitializer } from "./role-Initializer";

export default function RemoteProjectCostEstimatorApp(): JSX.Element {
  const [widgetToOpen, setWidgetToOpen] = useState<string | null>(
    "home-screen"
  );
  const [aiResponse, setAiResponse] = useState<any>(null);
  const [messageLoading, setMessageLoading] = useState(false);
  const [waitMessageLoading, setWaitMessageLoading] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [renderDone, setRenderDone] = useState(false);
  const [sessionId, setSessionId] = useState(`chat-session-${uuidv4()}`);
  const [projectId, setProjectId] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [projectContext, setProjectContext] = useState<ProjectContextData>({});
  const [persistData, setPersistData] = useState<any>();
  // const [artifactData, setArtifactData] = useState<any>();
  // const [steps, setSteps] = useState<Step[]>(INITIAL_STEPS);
  const [artifactReady, setArtifactReady] = useState(false);
  // const [feedbacksList, setFeedbacksList] = useState<FeedbackCardType[]>([]);
  const { artifactContext, setArtifactContext } = useModeDataStore();

  // Refs
  const widgetRef = useRef(widgetToOpen);
  // const mfApi = typeof window !== 'undefined' ? window.hostMicroFrontendApi : undefined;
  const mfApi = window.hostMicroFrontendApi;
  const queryClient = new QueryClient();
  
  useEffect(() => {
    const cleanup = setupMicroFrontend({
      setProjectId,
      setUserEmail,
      setProjectContext,
      setWidgetToOpen,
      // setArtifactData,
      setMessageLoading,
      setWaitMessageLoading,
      setIsStreaming,
      setRenderDone,
      setAiResponse,
      setArtifactReady,
      setArtifactContext,
      sessionId,
      replyMessage,
      projectContext,
      persistDataRef: { current: persistData },
      widgetRef,
      mfApi,
      userEmail,
      // navigate is optional now, fallback navigation will be used
    });

    return cleanup;
  }, [sessionId, replyMessage, projectContext, persistData]);
  console.log("RitikChat", sessionStorage.getItem("chatId"), sessionId);
  
  return (
    <QueryClientProvider client={queryClient}>
      <PrimeProvider>
        <RoleInitializer>
          <DynamicRouter />
          {/* <RouterProvider router={router} /> */}
        </RoleInitializer>
      </PrimeProvider>
      <Toaster />
    </QueryClientProvider>
  );
}
