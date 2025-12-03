import { StatusMessage } from './types';
import { MF_EVENTS, STATUS_TYPES } from './constants';
import { v4 as uuidv4 } from 'uuid';

/**
 * Send a status message to the host app when something is saved
 * @param itemName - The name of the item being saved (optional)
 * @param itemType - The type of item (e.g., "form", "project", "estimate") (optional)
 * @param additionalData - Any additional data to include (optional)
 */
const modeName = "GNC_PCE Mode";
export const sendSaveStatusMessage = (
  itemName?: string, 
  itemType?: string,
  additionalData?: Record<string, unknown>
) => {
  const mfApi = (window as typeof window & { hostMicroFrontendApi?: unknown })?.hostMicroFrontendApi;
  if (!mfApi) {
    console.warn('Micro frontend API not available');
    return;
  }

  const requestId = uuidv4();
  const timestamp = new Date();
  
  // Create a descriptive message
  let message = "Item saved successfully";
  if (itemName && itemType) {
    message = `${itemType} "${itemName}" has been saved successfully`;
  } else if (itemName) {
    message = `"${itemName}" has been saved successfully`;
  } else if (itemType) {
    message = `${itemType} has been saved successfully`;
  }

  const saveStatusMessage: StatusMessage = {
    messageType: STATUS_TYPES.SUCCESS,
    message: message,
    messageId: requestId,
    time: timestamp,
    isThinking: false,
    thinkingResponse: {
      role: "system",
      content: itemName && itemType 
        ? `User saved ${itemType}: ${itemName}` 
        : `User saved an item`,
      id: uuidv4(),
    },
    isStreamEnd: true,
    modeName: modeName,
    isReadyToPersist: false,
    data: additionalData ? {
      artifactData: {
        id: requestId,
        artifactTitle: "Save Operation",
        artifactSubTile: message,
        artifactData: additionalData,
        modeName: "GNC_PCE Moder",
        widgetName: "SaveOperation"
      }
    } : undefined
  };

  // Send the message to the host app
  mfApi.dispatch(MF_EVENTS.PROCESS_STATUS, saveStatusMessage);
  
  console.log('Save status message sent:', message);
};

/**
 * Send a loading status message when save operation starts
 * @param itemName - The name of the item being saved (optional)
 * @param itemType - The type of item (optional)
 */
// export const sendSaveLoadingMessage = (
//   itemName?: string,
//   itemType?: string
// ) => {
//   const mfApi = (window as typeof window & { hostMicroFrontendApi?: unknown })?.hostMicroFrontendApi;
  
//   if (!mfApi) {
//     console.warn('Micro frontend API not available');
//     return;
//   }

//   const requestId = uuidv4();
  
//   let message = "Saving...";
//   if (itemName && itemType) {
//     message = `Saving ${itemType} "${itemName}"...`;
//   } else if (itemName) {
//     message = `Saving "${itemName}"...`;
//   } else if (itemType) {
//     message = `Saving ${itemType}...`;
//   }

//   const loadingMessage: StatusMessage = {
//     messageType: STATUS_TYPES.LOADING,
//     message: message,
//     messageId: requestId,
//     time: new Date(),
//     isThinking: true,
//     thinkingResponse: {
//       role: "system",
//       content: itemName && itemType 
//         ? `Saving ${itemType}: ${itemName}` 
//         : "Saving item...",
//       id: uuidv4(),
//     },
//     isStreamEnd: false,
//     modeName: "Project Cost Estimator",
//   };

//   mfApi.dispatch(MF_EVENTS.PROCESS_STATUS, loadingMessage);
// };

/**
 * Send an error status message when save operation fails
 * @param itemName - The name of the item that failed to save (optional)
 * @param itemType - The type of item (optional)
 * @param errorMessage - Custom error message (optional)
 */
export const sendSaveErrorMessage = (
  itemName?: string,
  itemType?: string,
  errorMessage?: string
) => {
  const mfApi = (window as typeof window & { hostMicroFrontendApi?: unknown })?.hostMicroFrontendApi;
  if (!mfApi) {
    console.warn('Micro frontend API not available');
    return;
  }

  const requestId = uuidv4();
  
  let message = errorMessage || "Failed to save item";
  if (!errorMessage) {
    if (itemName && itemType) {
      message = `Failed to save ${itemType} "${itemName}"`;
    } else if (itemName) {
      message = `Failed to save "${itemName}"`;
    } else if (itemType) {
      message = `Failed to save ${itemType}`;
    }
  }

  const errorMsg: StatusMessage = {
    messageType: STATUS_TYPES.ERROR,
    message: message,
    messageId: requestId,
    time: new Date(),
    isThinking: false,
    thinkingResponse: {
      role: "system",
      content: `Error occurred while saving: ${message}`,
      id: uuidv4(),
    },
    isStreamEnd: true,
    modeName: modeName,
  };

  mfApi.dispatch(MF_EVENTS.PROCESS_STATUS, errorMsg);
  
  console.error('Save error message sent:', message);
};

/**
 * Send a status message to the host app when a new form is created
 * @param formType - The type of form being created (optional)
 */
export const sendCreateNewFormMessage = (
  formType?: string
) => {
  const mfApi = (window as typeof window & { hostMicroFrontendApi?: unknown })?.hostMicroFrontendApi;
  
  if (!mfApi) {
    console.warn('Micro frontend API not available');
    return;
  }

  const requestId = uuidv4();
  const timestamp = new Date();
  
  // Create a descriptive message
  const message = formType 
    ? `User is creating a new ${formType}` 
    : "User is creating a new form";

  const createFormMessage: StatusMessage = {
    messageType: STATUS_TYPES.SUCCESS,
    message: message,
    messageId: requestId,
    time: timestamp,
    isThinking: false,
    thinkingResponse: {
      role: "system",
      content: message,
      id: uuidv4(),
    },
    isStreamEnd: true,
    modeName: modeName,
    isReadyToPersist: false,
  };

  // Send the message to the host app
  mfApi.dispatch(MF_EVENTS.PROCESS_STATUS, createFormMessage);
  
  console.log('Create new form message sent:', message);
};