import { createClient } from "graphql-ws";
import { v4 as uuidv4 } from "uuid";
import { encodeParam, replaceAsteriskInAnchor } from "./helpers";
import { fetchAccessToken } from "./helpers";
import {
  DEFAULT_WEBSOCKET_CONFIG,
  MF_EVENTS,
  ARTIFACT_TITLES,
  WIDGET_NAMES,
} from "./constants";
import { MessageRequest, StatusMessage, StreamResponse } from "./types";
import { processArtifactData } from "./coreHelpers";
import { useAuthStore } from "@libs/store";
// Replaced invalid alias import with local config sourced from env
const config = {
  VITE_GNC_PCE_ASSISTANT_NAME: "projectcostestimator",
  VITE_WEBSOCKET_URL:  process.env.VITE_WEBSOCKET_URL || "wss://egpt.gcp.gnc-hq.com/graphql",
};
console.log("WS_URL", process.env.VITE_WEBSOCKET_URL);


export const extractWaitMessage = (inputString: string): string => {
  const prefix = "WaitMessage: ";
  const startIndex = inputString.indexOf(prefix);

  if (startIndex !== -1) {
    const extractedString = inputString.substring(startIndex + prefix.length);
    return extractedString.replace(prefix, "");
  }
  return "";
};

const getAssistantObj = async (
  event: any,
  accordianMessageArray: any[],
  setWidgetToOpen: (widget: string) => void,
  setAiResponse: (response: any) => void,
  setArtifactReady: (value: any) => void,
  setArtifactContext: (value: any) => void,
  userEmail: string,
  projectId: string
) => {
  const streamedresponse = {
    role: "assistant",
    content: "",
    id: uuidv4(),
  };

  const continueChatResult = event.data.chatStream.continueChatResult;
  const { thinking_break, is_orchestrator, isEnd, message } =
    continueChatResult;
  // console.log("###Thinking Break: ", thinking_break, "\nis_orchestrator: ", is_orchestrator, "\nisEnd: ", isEnd)

  // Case 1: Initial orchestrator message
  if (!thinking_break && is_orchestrator && !isEnd) {
    streamedresponse.content = replaceAsteriskInAnchor(
      message.content
    )?.replace(/WaitMessage: /g, "");
  }

  // Case 2: Orchestrator thinking break
  if (thinking_break && is_orchestrator && !isEnd) {
    streamedresponse.content = "";
    accordianMessageArray.push({
      responsedata: message.content,
      responseFrom: continueChatResult.responded_by,
      header_message: continueChatResult.header_message,
      finalResponseStatus: false,
    });
  }

  // Case 3: Final orchestrator message
  if (!thinking_break && is_orchestrator && isEnd) {
    streamedresponse.content = replaceAsteriskInAnchor(
      message.content
    )?.replace(/WaitMessage: /g, "");
  }

  // Case 4: Agent response
  if (!thinking_break && !is_orchestrator && !isEnd) {
    accordianMessageArray = [
      ...accordianMessageArray,
      {
        responsedata: message.content,
        responseFrom: continueChatResult.responded_by,
        header_message: continueChatResult.header_message,
        finalResponseStatus: true,
      },
    ];
  }

  // Case 5: Agent thinking break - process widget and JSON data
  if (thinking_break && !is_orchestrator && !isEnd) {
    // Extract widget name
    const headerMessage = continueChatResult.header_message;

    // Process JSON content
    const content = message.content;
    try {
      // Find the first { and last }
      const jsonStartIndex = content.indexOf("{");
      const jsonEndIndex = content.lastIndexOf("}") + 1;

      if (jsonStartIndex !== -1 && jsonEndIndex !== -1) {
        const jsonString = content.substring(jsonStartIndex, jsonEndIndex);
        // Clean the string of any control characters
        const sanitizedString = jsonString.replace(
          /[\u0000-\u001F\u007F-\u009F]/g,
          ""
        );
        const jsonData = JSON.parse(sanitizedString);
        setAiResponse(jsonData);
      }
    } catch (error) {
      console.error("Error parsing JSON from AI response:", error);
    }

    accordianMessageArray.push({
      responsedata: message.content,
      responseFrom: continueChatResult.responded_by,
      header_message: continueChatResult.header_message,
      finalResponseStatus: false,
    });

    if (headerMessage) {
      console.log("Header Message: ", headerMessage);
      const widgetMatch = headerMessage.match(/widget\s*:\s*"([^"]+)"/);
      if (widgetMatch && widgetMatch[1]) {
        console.log("Setting widget to:", widgetMatch[1]);
        console.log("Agent responded by: ", continueChatResult.responded_by);
        // setWidgetToOpen(widgetMatch[1]);
        console.log(
          "Continue Chat Result when setting widget: ",
          continueChatResult
        );
        // console.log("ARTIfact Cuntextt : ", continueChatResult.responded_by as keyof typeof ARTIFACT_TITLES)
        setWidgetToOpen(continueChatResult.responded_by);
        if (
          continueChatResult.responded_by !== "SOWRedlineUnderstandingAgent"
        ) {
          setArtifactReady(true);
          setArtifactContext({
            messageId: continueChatResult.requestId,
            artifactId: uuidv4(),
            artifactTitle: `${
              ARTIFACT_TITLES[
                continueChatResult.responded_by as keyof typeof ARTIFACT_TITLES
              ]
            }`,
            // artifactTitle: "This is from AI Service",
            artifactSubTitle: `Click to view!`,
            artifactData: processArtifactData(message.content),
            modeName: "GNC_PCE Mode",
            widgetName: continueChatResult.responded_by,
            userEmail: userEmail,
            projectId: projectId,
          });
        }
      }
    }
  }

  const annotations = message?.annotations;

  const assistantObj: StreamResponse = {
    role: "assistant",
    content: streamedresponse.content,
    orchestratorAndAgentsMessages: accordianMessageArray,
    time: new Date(),
    requestId: continueChatResult.requestId ?? "",
    citations: message.citations,
    annotations: annotations,
    resourceId: continueChatResult.resourceId,
    citationDisplayType: message.citationDisplayType ?? "",
  };

  if (annotations) {
    for (let index = 0; index < annotations.length; index++) {
      const annotation = annotations[index];
      assistantObj.content = assistantObj.content?.replace(
        annotation.text,
        annotation.text + `<sup>${index}</sup>`
      );
    }
  }

  return assistantObj;
};

export const getResponseAndWidget = async (
  request: MessageRequest,
  projectId: string | undefined,
  projectContext: any,
  sessionId: string,
  replyMessage: string,
  mfApi: any,
  userEmail: string,
  callbacks: {
    setMessageLoading: (value: boolean) => void;
    setWaitMessageLoading: (value: boolean) => void;
    setIsStreaming: (value: boolean) => void;
    setRenderDone: (value: boolean) => void;
    setWidgetToOpen: (value: string) => void;
    setAiResponse: (value: any) => void;
    setArtifactReady: (value: any) => void;
    setArtifactContext: (value: any) => void;
  },

  customMetaData: any,
  assistantName?: string
) => {
  const {
    setMessageLoading,
    setWaitMessageLoading,
    setIsStreaming,
    setRenderDone,
    setWidgetToOpen,
    setAiResponse,
    setArtifactReady,
    setArtifactContext,
  } = callbacks;
  const { user, isLoggedIn } = useAuthStore.getState();

  const userQuery = request.message;
  const accessToken = await fetchAccessToken();
  const promptPayload = {
  access_token: accessToken || user?.accessToken,
  chat_session_id: sessionId,
  estimation_number: window.location.pathname.split("/edit/")[1] || "",
  };
  const formattedQuery =
     `User Query: ${userQuery}` +
     (JSON.stringify(projectContext) === "{}"
       ? ""
       : ` Project Context: ${
           typeof projectContext === "string"
             ? projectContext
             : JSON.stringify(projectContext)
  }`) + ` $$$json${JSON.stringify(promptPayload)}$$$` ;
  const requestId = `requestId-${uuidv4()}`;
  

  setMessageLoading(true);
  setWaitMessageLoading(false);

  const chatAssistantName =
    assistantName ?? config.VITE_GNC_PCE_ASSISTANT_NAME ?? "";
  const client = await createClient({
    url: config.VITE_WEBSOCKET_URL ?? "",
  });

  console.log("[TEST] variables: ", sessionId, sessionStorage.getItem("chatId"));

  (async () => {
    const subscription = client.iterate({
      query: `subscription Subscription($guestSessionId: String!, $sessionId: String!, $name:String!, $organizationName:String!, $aiModel:String!, $prompt:String!, $userName:String!, $userEmailId:String!, $userId:String!, $requestId:String!,$replyMessage:String!,$customPrompt:String, $notificationSessionId:String,$images:String,$customMetaData:JSON) {
      chatStream(guestSessionId: $guestSessionId, sessionId: $sessionId, name:$name, organizationName:$organizationName, aiModel:$aiModel, prompt:$prompt, userName:$userName, userEmailId:$userEmailId, userId:$userId, requestId:$requestId, replyMessage:$replyMessage, customPrompt:$customPrompt, notificationSessionId:$notificationSessionId, images:$images, customMetaData: $customMetaData) {
        continueChatResult {
          isEnd
          thinking_break
          is_orchestrator
          is_agent
          responded_by
          header_message
          confidenceScore
          requestId
          replyMessage
          sessionId
          message {
            citations {
              citation_number
              title
              url
              description
              metadata {
                page_index
              }
              customMetaData
            }
            annotations {
              citations {
                citation_number
                title
                url
                description
                metadata {
                  page_index
                }
                customMetaData
              }
              text
            }
            citationDisplayType
            next_query_suggestions {
              query
            }
            response_type
            content
            id
          }
          resourceId
        }
      }
    }`,

      // variables: {
        // guestSessionId: window.location.pathname.split("/chat/")[1] || uuidv4(), //`${user?.email}-${project._id ? project._id : ""}`,

      //   sessionId: `${
      //     DEFAULT_WEBSOCKET_CONFIG.ORGANIZATION_NAME
      //   }-${chatAssistantName}-${uuidv4()}`,
      //   name: encodeParam(chatAssistantName),
      //   organizationName: encodeParam(
      //     DEFAULT_WEBSOCKET_CONFIG.ORGANIZATION_NAME
      //   ),
      //   aiModel: encodeParam(DEFAULT_WEBSOCKET_CONFIG.AI_MODEL),
      //   prompt:
      //     replyMessage === ""
      //       ? encodeParam(formattedQuery)
      //       : encodeParam(replyMessage + "\n" + formattedQuery),
      //   userName: encodeParam(user?.provider?.name), //encodeParam("yash-mathur"),
      //   userEmailId: encodeParam(user?.email), //encodeParam("yash.mathur@techolution.com"),
      //   userId: encodeParam(DEFAULT_WEBSOCKET_CONFIG.USER_ID),
      //   requestId: encodeParam(requestId),
      //   replyMessage: replyMessage,
      //   notificationSessionId: sessionId,
      //   images: JSON.stringify([]),
      //   customMetaData: customMetaData,
      //   // metadata: JSON.stringify({"key": "value"}) // Add your metadata object here
      // },
      
      variables: {
        guestSessionId: sessionStorage.getItem("chatId") || uuidv4() || window.location.pathname.split("/chat/")[1], //`${user?.email}-${project._id ? project._id : ""}`,
        sessionId: `${
          DEFAULT_WEBSOCKET_CONFIG.ORGANIZATION_NAME
        }-${chatAssistantName}-${uuidv4()}`,
        chatSessionId: sessionStorage.getItem("chatId") || uuidv4() || window.location.pathname.split("/chat/")[1], // TODO: for testing need to remove once confirmation from riyansh
        name: encodeParam(chatAssistantName) || "projectcostestimator",
        organizationName: encodeParam(
          DEFAULT_WEBSOCKET_CONFIG.ORGANIZATION_NAME
        ),
        aiModel: encodeParam(DEFAULT_WEBSOCKET_CONFIG.AI_MODEL),
        prompt:  replyMessage === ""
            ? encodeParam(formattedQuery)
            : encodeParam(replyMessage + "\n" + formattedQuery),
        userName: encodeParam(user?.provider?.name), //encodeParam("Ritik Dubey"),
        userEmailId: encodeParam(user?.email), //encodeParam("ritik.dubey@techolution.com"),
        userId: encodeParam(user?._id || DEFAULT_WEBSOCKET_CONFIG.USER_ID),
        requestId: encodeParam(requestId),
        replyMessage: replyMessage,
        notificationSessionId: sessionId,
        images: JSON.stringify([]),
        customMetaData: customMetaData,
        // chatPreviewId: `${
        //   DEFAULT_WEBSOCKET_CONFIG.ORGANIZATION_NAME
        // }-${chatAssistantName}-${sessionStorage.getItem("chatId") || uuidv4()}`,
        testQuestion: "",
        testAnswer: "",
        testVariants: "{\"Edit\":[],\"Add\":[],\"Delete\":[]}",
        agent_config: null,
        isAudioAgent: false
    }

    });

    const accordianMessageArray: any[] = [];

    try {
      let event: any;
      for await (event of subscription) {
        setIsStreaming(true);
        setRenderDone(false);

        const content =
          event.data.chatStream.continueChatResult.message.content;

        if (content.includes("WaitMessage: ")) {
          setMessageLoading(false);
          setWaitMessageLoading(true);
          const waitMessage = extractWaitMessage(content + "\n\n");

          const thinkingStatusMessage: StatusMessage = {
            messageType: "loading",
            message: "",
            messageId: requestId,
            time: new Date(),
            isThinking: true,
            thinkingResponse: {
              role: "assistant",
              content: waitMessage,
              id: uuidv4(),
            },
            isStreamEnd: (event?.data?.chatStream?.continueChatResult?.isEnd as boolean) || false,
          };

          mfApi.dispatch(MF_EVENTS.PROCESS_STATUS, thinkingStatusMessage);
        } else {
          setMessageLoading(false);
          setWaitMessageLoading(false);

          const assistantObject = await getAssistantObj(
            event,
            accordianMessageArray,
            setWidgetToOpen,
            setAiResponse,
            setArtifactReady,
            setArtifactContext,
            userEmail,
            projectId ?? ""
          );
// We are sending thinking status in both the cases to update the status message with isStreamEnd flag
          const thinkingStatusMessage: StatusMessage = {
            messageType: "loading",
            message: "",
            messageId: assistantObject.requestId,
            time: new Date(),
            isThinking: true,
            thinkingResponse: assistantObject,
            isStreamEnd: (event?.data?.chatStream?.continueChatResult?.isEnd as boolean) || false,
          };

          mfApi.dispatch(MF_EVENTS.PROCESS_STATUS, thinkingStatusMessage);
          if (thinkingStatusMessage.isStreamEnd) {
            setIsStreaming(false);
            setRenderDone(true);
          }
          // if (event?.data?.chatStream?.continueChatResult?.isEnd) {
          //   setIsStreaming(false);
          //   setRenderDone(true);
          // }
        }
      }
    } catch (error) {
      console.error("Error in AI stream processing:", error);
      setMessageLoading(false);
      setWaitMessageLoading(false);
      setIsStreaming(false);
      throw error;
    }
  })();
};

export const processAIResponse = (content: string): any => {
  try {
    const jsonStartIndex = content.indexOf("{");
    const jsonEndIndex = content.lastIndexOf("}") + 1;

    if (jsonStartIndex !== -1 && jsonEndIndex !== -1) {
      const extractedJsonString = content.substring(
        jsonStartIndex,
        jsonEndIndex
      );
      const sanitizedJsonString = extractedJsonString.replace(
        /[\u0000-\u001F\u007F]/g,
        ""
      );
      return JSON.parse(sanitizedJsonString);
    }
    return null;
  } catch (error) {
    console.error("Error processing AI response:", error);
    return null;
  }
};

export const extractWidgetName = (headerMessage: string): string | null => {
  const widgetNameMatch = headerMessage.match(/widget\s*:\s*\"(.*?)\"/);
  return widgetNameMatch ? widgetNameMatch[1] : null;
};
