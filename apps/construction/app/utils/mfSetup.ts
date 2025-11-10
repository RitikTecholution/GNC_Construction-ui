import {
  IMicroFrontendApi,
  ProjectDataRequest,
} from "./constants";
import { MF_EVENTS } from "./constants";
import {
  MessageRequest,
  widgetDataResponseInterface,
  ArtifactData,
} from "./types";
import { fetchProjectContext, getArtifactById } from "./dataManagement";
import { getResponseAndWidget } from "./aiServices";

// eslint-disable-next-line @nx/enforce-module-boundaries
import { User, ArtifactContext, UserDetailsRequest  } from "libs/types/src";
import { useAuthStore } from "@libs/store";
interface SetupConfig {
  setProjectId: (id: string) => void;
  setUserEmail: (email: string) => void;
  setProjectContext: (context: any) => void;
  setWidgetToOpen: (widget: string) => void;
  // setArtifactData: (data: any) => void;
  setMessageLoading: (loading: boolean) => void;
  setWaitMessageLoading: (loading: boolean) => void;
  setIsStreaming: (streaming: boolean) => void;
  setRenderDone: (done: boolean) => void;
  setAiResponse: (response: any) => void;
  setArtifactReady: (value: any) => void;
  setArtifactContext: (value: ArtifactContext) => void;
  sessionId: string;
  replyMessage: string;
  projectContext: any;
  persistDataRef: React.MutableRefObject<any>;
  widgetRef: React.MutableRefObject<string | null>;
  mfApi: IMicroFrontendApi;
  userEmail: string;
  navigate?: (route: string) => void; // Make it optional to avoid breaking existing code
}

export const setupMicroFrontend = (config: SetupConfig) => {
  const {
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
    persistDataRef,
    widgetRef,
    mfApi,
    userEmail,
    navigate,
  } = config;

  if (!mfApi) {
    console.warn("Remote MicroFrontend API not initialized");
    return () => null;
  }

  // Handle main message subscription
  const messageSubscription = mfApi.subscribe<MessageRequest>(
    "GNC_PCE Mode",
    async (request: any) => {
      console.log("Received in mode: ", request);
      setProjectId(request?.projectId as string);
      setUserEmail(request?.userEmail as string);

      console.log("Request received in GNC Mode Test:", request);

      // await fetchProjectContext(request.projectId as string, {
      //   setProjectContext,
      // });

      await getResponseAndWidget(
        request,
        request?.projectId,
        projectContext,
        sessionId,
        replyMessage,
        mfApi,
        userEmail,
        {
          setMessageLoading,
          setWaitMessageLoading,
          setIsStreaming,
          setRenderDone,
          setWidgetToOpen,
          setAiResponse,
          setArtifactReady,
          setArtifactContext,
        },
        {
          projectId: request?.projectId,
          context: JSON.stringify({}),
        }
      );
    }
  );

  // Handle widget data response
  const widgetDataSubscription = mfApi.subscribe<widgetDataResponseInterface>(
    MF_EVENTS.RECEIVE_WIDGET_DATA,
    async (response: any) => {
      console.log("[TEST] GNC PCE Mode received child data", response);
      response["requestStatus"] = "success";
      mfApi.dispatch(MF_EVENTS.RECEIVE_PROJECT_DATA, response);
    }
  );

  // Handle project data request
  const projectDataSubscription = mfApi.subscribe<ProjectDataRequest>(
    MF_EVENTS.GET_PROJECT_DATA,
    (request: any) => {
      console.log("Remote received GET_PROJECT_DATA request:", request);

      const currentModeData = {
        widget: widgetRef.current,
        mode: request.modeName,
        project_id: request.projectId,
        storeId: request.storeId,
      };

      mfApi.dispatch(MF_EVENTS.GET_WIDGET_DATA, currentModeData);
    }
  );

  // Handle artifact data
  const artifactDataSubscription = mfApi.subscribe<ArtifactContext>(
    MF_EVENTS.SEND_ARTIFACT_DATA,
    async (request: any) => {
      console.log("Remote received SEND_ARTIFACT_DATA request:", request);
      //* get artifact data...
      const fetchedArtifactData = await getArtifactById(request.artifactId);
      console.log("fetched artifact :", fetchedArtifactData);
      // setArtifactData(fetchedArtifactData.artifactData);
      setArtifactContext(fetchedArtifactData);
      setWidgetToOpen(fetchedArtifactData.widgetName as string);
    }
  );

  const userDetailsPayload: UserDetailsRequest = { modeName: "GNC_PCE Mode" };
  mfApi.dispatch(MF_EVENTS.GET_USER_DETAILS, userDetailsPayload);

  const userDetailsSubscription = mfApi.subscribe<User>(
    MF_EVENTS.RECEIVE_USER_DETAILS,
    async (request: any) => {
      console.log("[TEST] Remote received RECEIVE_USER_DETAILS request:", request);

      useAuthStore.getState().setUser(request);
    }
  );

  // Handle redirect details subscription
  const redirectDetailsSubscription = mfApi.subscribe<{ route: string }>(
    'REDIRECT_DETAILS',
    (request: { route: string }) => {
      if (request.route) {
        
        // Check if navigate function is available (React Router hook)
        if (navigate) {
          navigate(request.route);
        } else {
          // Fallback: Use window.history.pushState for navigation
          // This works with your DynamicRouter setup
          const basePath = getBasePath();
          const fullPath = basePath + request.route;
          window.history.pushState(null, '', fullPath);
          
          // Trigger a popstate event to make the router react to the change
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      }
    }
  );

  // Helper function to get the current base path (same logic as in routes.tsx)
  const getBasePath = () => {
    const pathname = window.location.pathname;
    let baseName = '/';
    let match = pathname.match(/^\/mode\/([^/]+)\/submode\/([^/]+)/);

    if (match) {
      const mode = match[1];
      const submode = decodeURIComponent(match[2]);
      baseName = `/mode/${mode}/submode/${submode}`;
    } else {
      match = pathname.match(/^\/mode\/([^/]+)/);
      if (match) {
        const mode = match[1];
        baseName = `/mode/${mode}`;
      }
    }

    return baseName;
  };

  // for feedback testing
  // const sampleFeedbackPayload : FeedbackRequest = {
  //   feedbackData: {
  //     originalContent: "Proposals Mode ",
  //     suggestedReplacement: "Random SOW",
  //     applyTo: "Proposals Mode",
  //     whenToApply: "When To Apply",
  //     whenNotToApply: "When Not To Apply",
  //   },
  //   modeName: "Proposals Mode",
  //   modeAssistantName: "cwassistantrf",
  //   widgetName: "SOW",
  // };
  // mfApi.dispatch(MF_EVENTS.FEEDBACK_STATUS, sampleFeedbackPayload);

  // for instant learning testing

  const oldTexts: string[] = [
    "I am bird",
    "he is good and a great man & best woman",
  ];
  const newTexts: string[] = [
    "I am a dog",
    "he is very excellant and worst boy & woman",
  ];
  // const instantLearningTriggerSubscription = mfApi.subscribe<InstantLearningGetRequest>(
  //   MF_EVENTS.INSTANT_LEARNING_GET_TRIGGER,
  //   async (request) => {
  //     console.log("Remote received INSTANT_LEARNING_GET_TRIGGER request:", request);
  //     const sampleData:InstantLearningData = {
  //       instantLearningData: {
  //         oldTexts: oldTexts,
  //         newTexts: newTexts,
  //       },
  //       modeName: request.modeName,
  //       modeAssistantName: "cwassistantrf",
  //     }
  //     const samplePayload : InstantLearningReceiveRequest = {
  //       modeName: request.modeName,
  //       id: request.id,
  //       requestStatus: "success",
  //       data: sampleData,
  //     };
  //     console.log("Now sending payload to INSTANT_LEARNING_RECEIVE_TRIGGER:", samplePayload);
  //     mfApi.dispatch(MF_EVENTS.INSTANT_LEARNING_RECEIVE_TRIGGER,samplePayload)
  //   }
  // );

  console.log("[MODE] GNC Mode MicroFrontend API initialized");

  mfApi.dispatch(MF_EVENTS.REMOTE_READY, {
    modeName: "GNC_PCE Mode",
    isLoaded: true,
  });

  // Return cleanup function
  return () => {
    userDetailsSubscription();
    messageSubscription();
    widgetDataSubscription();
    projectDataSubscription();
    artifactDataSubscription();
    redirectDetailsSubscription();
    // instantLearningTriggerSubscription();
  };
};

export const dispatchMFEvent = (
  mfApi: any,
  eventName: string,
  data: any
): void => {
  if (!mfApi) {
    console.warn(
      `Cannot dispatch ${eventName}: MicroFrontend API not initialized`
    );
    return;
  }
  mfApi.dispatch(eventName, data);
};

export const subscribeMFEvent = <T>(
  mfApi: IMicroFrontendApi,
  eventName: string,
  callback: (data: T) => void
): (() => void) => {
  if (!mfApi) {
    console.warn(
      `Cannot subscribe to ${eventName}: MicroFrontend API not initialized`
    );
    return () => null;
  }
  return mfApi.subscribe<T>(eventName, callback);
};
