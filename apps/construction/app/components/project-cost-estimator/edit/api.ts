import { useMutation, useQuery } from "@tanstack/react-query";

import { useNavigate, useParams } from "react-router-dom";
import {
  ConstructionData,
  Estimation,
  PreConstructionData,
} from "@libs/services";
import toast from "react-hot-toast";
import { useDebounce } from "@libs/utils";
import PreConstruction from "./pre-construction";
import { ApiResponse, ApiWrapper } from "libs/http/http";
import { apiConnector } from "@libs/services";
import { estimationService } from "../../../service.instances";
const apiBaseUrl = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

export const useApi = (
  setEstimation: any,
  resetConstrutionAndPreConstructionData: any
) => {
  const { id } = useParams();
  const navigate = useNavigate();

  // create API
  const createMutation = useMutation({
    mutationFn: estimationService.createEstimation,
    onSuccess: (data) => {
      toast.success("Estimation form created successfully!");
      navigate(`/edit/${data.data.estimationNumber}`);
    },
    onError: (error) => {
      console.error("Create failed:", error);
    },
  });

  const { data, isLoading, isError, error, isFetching, refetch } = useQuery<
    ApiResponse<Estimation>
  >({
    queryKey: ["estimation", id], // Query will refetch when tableState changes
    queryFn: ({ queryKey }) => {
      console.log("queryId1", queryKey[1]);
      // TODO: After receiving the proper data add this queryKey[1] instead of 110011
      return estimationService.findEstimation(queryKey[1] as number);
    },
    enabled: !!id, // calls API only if Url contains ID
    staleTime: 2, // Data stays fresh for 5 minutes
    gcTime: 2 * 60 * 1000, // Cache for 10 minutes
    retry: 2, // Retry failed requests twice
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
  });

  const {
    data: dropdownsData,
    isLoading: isDropdownLoading,
    isError: isDropdownError,
    error: dropdownsError,
  } = useQuery({
    queryKey: ["dropdowns"],
    queryFn: () => {
      return estimationService.getProjectDetailOptions();
    },
    enabled: true,
    staleTime: 0, // Data stays fresh for 5 minutes
    gcTime: 0, // Cache for 10 minutes
    retry: 2, // Retry failed requests twice
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
    refetchOnMount : "always"
  });

  const updateMutation = useMutation({
    mutationFn: (payload: any) => estimationService.updateEstimation(payload),
    retry: 2,
    onError: (error) => {
      console.error("Update failed:", error);
    },
  });

  const evaluateMutation = useMutation({
    mutationFn: (payload) => estimationService.evaluateEstimation(payload),
    onSuccess: (res, payload) => {
      console.log(res, payload);
      const preConstructionRes = res.data.preConstruction;
      const constructionRes = res.data.construction;

      const preConstructionPayload = (payload as any).preConstruction;

      const constructionPayload = (payload as any).construction;
      setEstimation((prev: Estimation) => {
        const preConstructionUpdate: any = {
          ...prev.preConstruction,
        };
        const constructionUpdate: any = {
          ...prev.construction,
        };

        if (
          preConstructionPayload &&
          Object.keys(preConstructionPayload).length > 0
        ) {
          Object.keys(preConstructionPayload).forEach((ele) => {
            preConstructionUpdate[ele] = {
              ...preConstructionUpdate[ele],
              ...preConstructionPayload[ele],
            };
          });
        }

        if (preConstructionRes && Object.keys(preConstructionRes).length > 0) {
          Object.keys(preConstructionRes).forEach((ele) => {
            preConstructionUpdate[ele] = {
              ...preConstructionUpdate[ele],
              ...preConstructionRes[ele],
            };
          });
        }

        if (
          constructionPayload &&
          Object.keys(constructionPayload).length > 0
        ) {
          Object.keys(constructionPayload).forEach((ele) => {
            constructionUpdate[ele] = {
              ...constructionUpdate[ele],
              ...constructionPayload[ele],
            };
          });
        }

        if (constructionRes && Object.keys(constructionRes).length > 0) {
          Object.keys(constructionRes).forEach((ele) => {
            constructionUpdate[ele] = {
              ...constructionUpdate[ele],
              ...constructionRes[ele],
            };
          });
        }
        return {
          ...prev,
          preConstruction: preConstructionUpdate,
          construction: constructionUpdate,
          totals: res.data.totals
        } as Estimation;
      });
      resetConstrutionAndPreConstructionData();
    },
    onError: (err) => {
      console.error("Evaluation Failed:", err);
    },
  });

  return {
    data,
    isLoading,
    createMutation,
    updateMutation,
    evaluateMutation,
    dropdownsData,
    isDropdownLoading,
    isDropdownError,
    dropdownsError,
    refetch,
  };
};

// Global Macro APIs
const fetchDefaultValues = async (segmentCode: string, searchValue: string) => {
  try {
    const res = await apiConnector(
      "GET",
      `${apiBaseUrl}/admin/default-values`,
      null,
      undefined,
      { search: searchValue, segmentCode, pageSize: 200 }
    );
    return res.data;
  } catch (error: any) {
    if (error?.response?.status === 401) {
      // Call /me API to refresh accessToken
      try {
        const BASE_URL = process.env.VITE_APPSEC_URL || "";
        const res = await fetch(`${BASE_URL}/api/user/me`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache",
            "Pragma": "no-cache",
          }
        });
        if (res.ok) {
          const data = await res.json();
          if (data.accessToken) {
            // Update Zustand store and sessionStorage
            const { setAccessToken } = require("@libs/store").useAuthStore.getState();
            setAccessToken(data.accessToken);
            sessionStorage.setItem("pce_token", data.accessToken);
          }
        }
      } catch (err) {
        console.error("Failed to refresh accessToken via /me", err);
      }
    }
    throw error;
  }
};
export const useDefaultValues = (segmentCode: string, searchValue: string) => {
  return useQuery({
    queryKey: ["defaultValues", segmentCode, searchValue],
    queryFn: () => fetchDefaultValues(segmentCode,searchValue),
    enabled: !!segmentCode, // only call if segmentCode exists
    staleTime: 2 * 60 * 1000, // 2 mins
    gcTime: 5 * 60 * 1000,   // 5 mins
    retry: 2,
    refetchOnWindowFocus: false,
    refetchOnMount: "always"
  });
};

// pdf download
export const useDownloadPdf = (id: string | number, enabled: boolean) => {
  return useQuery({
    queryKey: ["download-pdf", id],
    queryFn: () => estimationService.downloadPdf(id),
    enabled,
    staleTime: 0,
  });
};
