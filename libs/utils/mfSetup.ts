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

import {
  ArtifactContext,
  User,
  UserDetailsRequest,
} from "../types/src/index";
import useAuthStore from "../store/src/lib/userDetailsStore";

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
  } = config;

  if (!mfApi) {
    console.warn("Remote MicroFrontend API not initialized");
    return () => null;
  }

  // Handle main message subscription
  const messageSubscription = mfApi.subscribe<MessageRequest>(
    "GNC_PCE Modedev",
    async (request: any) => {
      console.log("Received in mode: ", request);
      setProjectId(request?.projectId as string);
      setUserEmail(request?.userEmail as string);

      console.log("Request received in Proposals Mode Test:", request);

      await fetchProjectContext(request.projectId as string, {
        setProjectContext,
      });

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
      console.log("[TEST] Proposals Mode received child data", response);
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

  const userDetailsPayload: UserDetailsRequest = { modeName: "Proposals Mode" };
  mfApi.dispatch(MF_EVENTS.GET_USER_DETAILS, userDetailsPayload);

  const userDetailsSubscription = mfApi.subscribe<User>(
    MF_EVENTS.RECEIVE_USER_DETAILS,
    async (request: any) => {
      console.log("[TEST] Remote received RECEIVE_USER_DETAILS request:", request);

      useAuthStore.getState().setUser(request);
    }
  );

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

  console.log("[MODE] Proposals Mode MicroFrontend API initialized");

  mfApi.dispatch(MF_EVENTS.REMOTE_READY, {
    modeName: "Proposals Mode",
    isLoaded: true,
  });

  // Return cleanup function
  return () => {
    userDetailsSubscription();
    messageSubscription();
    widgetDataSubscription();
    projectDataSubscription();
    artifactDataSubscription();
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
