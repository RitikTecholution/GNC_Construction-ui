import { ArtifactContext } from "./types";
import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

type Updater<T> = T | ((prev: T) => T);

interface ModeDataStore {
  selectedFiles: FileList | null;
  showExportHvpdDialog: boolean;
  artifactContext: ArtifactContext;
  showApprovalStatusDialog: boolean;
  showRedlinesDialog: boolean;
  showCommentsPanel: boolean;

  setSelectedFiles: (files: FileList | null) => void;
  setShowExportHvpdDialog: (showExportHvpdDialog: boolean) => void;
  setArtifactContext: (data: Updater<ArtifactContext>) => void;
  setShowApprovalStatusDialog: (showApprovalStatusDialog: boolean) => void;
  setShowRedlinesDialog: (showRedlinesDialog: boolean) => void;
  setShowCommentsPanel: (showCommentsPanel: boolean) => void;
}

// Utility function to create actions
const createUpdater =
  <T>(key: keyof ModeDataStore) =>
  (set: any) =>
  (value: Updater<T>) =>
    set((state: ModeDataStore) => ({
      [key]:
        typeof value === "function"
          ? (value as (prev: T) => T)(state[key] as T)
          : value,
    }));

export const useModeDataStore = create<ModeDataStore>((set) => ({
  selectedFiles: null,
  showExportHvpdDialog: false,
  artifactContext: {
    artifactId: uuidv4(),
    artifactTitle: "This is default value",
    artifactData: {},
    modeName: "Proposals Mode",
    widgetName: "home-screen",
    userEmail: "",
  },
  showApprovalStatusDialog: false,
  showRedlinesDialog: false,
  showCommentsPanel: false,

  setSelectedFiles: createUpdater<FileList | null>("selectedFiles")(set),
  setShowExportHvpdDialog: createUpdater<boolean>("showExportHvpdDialog")(set),
  setArtifactContext: createUpdater<ArtifactContext>("artifactContext")(set),
  setShowApprovalStatusDialog: createUpdater<boolean>(
    "showApprovalStatusDialog"
  )(set),
  setShowRedlinesDialog: createUpdater<boolean>("showRedlinesDialog")(set),
  setShowCommentsPanel: createUpdater<boolean>("showCommentsPanel")(set),
}));

export default useModeDataStore;
