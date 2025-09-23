import axios from "axios";
import { API_ENDPOINTS, DEFAULT_BUCKET_NAME } from "./constants";
import { ProjectData, Thread } from "./types";
import { ArtifactContext } from "./types";

export const fetchAndProcessFiles = async (
  projectId: string
): Promise<string> => {
  try {
    const listFilesResponse = await axios.get(
      API_ENDPOINTS.PROJECT_FILES.replace("{project_id}", projectId),
      {
        params: { bucket_name: DEFAULT_BUCKET_NAME },
      }
    );
    const fileList = listFilesResponse.data.file_urls || [];
    console.log("File list: ", fileList);

    let allContent = "";
    for (const file of fileList) {
      const formData = new FormData();
      formData.append("file_path", file);
      const fileContentResponse = await axios.post(
        API_ENDPOINTS.FILE_CONTENT,
        formData
      );

      allContent += fileContentResponse.data.content || "";
    }

    return allContent;
  } catch (error) {
    console.error("Error fetching and processing files:", error);
    return "";
  }
};

export const fetchProjectContext = async (
  projectId: string,
  callbacks: {
    setProjectContext: (context: ProjectData) => void;
  }
): Promise<void> => {
  console.log("Fetching project context...");
  const { setProjectContext } = callbacks;

  try {
    if (!projectId) {
      console.log("Project Id Not Present!");
      return;
      // throw new Error("Project ID is required");
    }

    const response = await axios.get(`${API_ENDPOINTS.PROJECT}/${projectId}`);


    console.log("Response project context: ", response);
    if (response.status === 200) {
      const currentContext = response.data.context;

      if (!currentContext || Object.keys(currentContext).length === 0) {
        const filesContent = await fetchAndProcessFiles(projectId);

        const initialContext: ProjectData = {
          files: {
            fileList: [],
            combinedContent: filesContent,
          },
          context: {
            status: "initialized",
            createdAt: new Date().toISOString(),
          },
        };

        console.log("Initial project context : ", initialContext);

        setProjectContext(initialContext);
      } else {
        console.log("current project context : ", currentContext);

        setProjectContext(currentContext);
      }
    } else {
      throw new Error(`Failed to fetch context. Status: ${response.status}`);
    }
  } catch (error) {
    console.error("Error fetching project context:", error);
    throw error;
  }
};

export const saveArtifact = async (
  artifactData: ArtifactContext
): Promise<void> => {
  try {
    const response = await axios.post(API_ENDPOINTS.ARTIFACT, artifactData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status !== 200) {
      throw new Error(`Failed to save artifact. Status: ${response.status}`);
    } else {
      console.log("Artifact saved successfully");
    }
  } catch (error) {
    console.error("Error saving artifact:", error);
    throw error;
  }
};

// export const updateArtifact = async (artifactData: {
//   id: string;
//   artifactData?: any;
//   optionalData?: {
//     isEmailSent?: boolean;
//     emailSentAt?: string;
//     [key: string]: any;
//   };
//   comments?: Thread[];
// }): Promise<void> => {
//   try {
//     const response = await axios.put(
//       API_ENDPOINTS.ARTIFACT + `/${artifactData?.id}`,
//       {
//         artifactData: artifactData.artifactData,
//         optionalData: artifactData.optionalData,
//         comments: artifactData.comments,
//       },
//       {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     if (response.status !== 200) {
//       throw new Error(`Failed to update artifact. Status: ${response.status}`);
//     } else {
//       console.log("Artifact updated successfully");
//     }
//   } catch (error) {
//     console.error("Error while updating artifact:", error);
//     throw error;
//   }
// };

export const updateArtifact = async (artifactData: {
  id: string;
  artifactData?: any;
  optionalData?: {
    isEmailSent?: boolean;
    emailSentAt?: string;
    [key: string]: any;
  };
  comments?: Thread[];
  redlines?: any;
}): Promise<void> => {
  try {
    // Build payload object conditionally
    const payload: any = {};

    if (artifactData.artifactData !== undefined) {
      payload.artifactData = artifactData.artifactData;
    }

    if (artifactData.optionalData !== undefined) {
      payload.optionalData = artifactData.optionalData;
    }

    if (artifactData.comments !== undefined) {
      payload.comments = artifactData.comments;
    }

    if (artifactData.redlines !== undefined) {
      payload.redlines = artifactData.redlines;
    }

    const response = await axios.put(
      API_ENDPOINTS.ARTIFACT + `/${artifactData.id}`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status !== 200) {
      throw new Error(`Failed to update artifact. Status: ${response.status}`);
    } else {
      console.log("Artifact updated successfully");
    }
  } catch (error) {
    console.error("Error while updating artifact:", error);
    throw error;
  }
};

/**
 * Fetches an artifact by its ID
 * @param id - The ID of the artifact to fetch
 * @returns Promise containing the artifact data
 */
export const getArtifactById = async (id: string) => {
  try {
    const response = await axios.get(`${API_ENDPOINTS.ARTIFACT}/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status !== 200) {
      throw new Error(`Failed to fetch artifact. Status: ${response.status}`);
    }

    return response.data;
  } catch (error) {
    console.error("Error fetching artifact:", error);
    throw error;
  }
};

export const updateProjectContext = async (
  projectId: string,
  newContext: any
): Promise<void> => {
  try {
    const response = await axios.put(
      `${API_ENDPOINTS.PROJECT}/${projectId}`,
      { context: newContext },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.status !== 200) {
      throw new Error(
        `Failed to update project context. Status: ${response.status}`
      );
    }
  } catch (error) {
    console.error("Error updating project context:", error);
    throw error;
  }
};

export const getProjectData = async (projectId: string): Promise<any> => {
  try {
    const response = await axios.get(`${API_ENDPOINTS.PROJECT}/${projectId}`);

    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error(`Failed to get project data. Status: ${response.status}`);
    }
  } catch (error) {
    console.error("Error getting project data:", error);
    throw error;
  }
};
