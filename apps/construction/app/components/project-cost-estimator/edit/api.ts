import { useMutation, useQuery } from "@tanstack/react-query";

import { estimationService } from "../../../service.instances";

import { useNavigate, useParams } from "react-router-dom";
import { Estimation } from "@libs/services";
import { ApiResponse } from "libs/http/http";
import toast from "react-hot-toast";
import { apiConnector } from "@libs/services";
const apiBaseUrl = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

export const useApi = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // create API
  const mutation = useMutation({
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
    staleTime: 5 * 60 * 1000, // Data stays fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Cache for 10 minutes
    retry: 2, // Retry failed requests twice
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
  });

  return {
    data,
    isLoading,
    mutation,
    dropdownsData,
    isDropdownLoading,
    isDropdownError,
    dropdownsError
  };
};

export const useUpdateEstimation = () => {
  return useMutation({
    mutationFn: (payload: any) =>
      estimationService.updateEstimation(payload),
    onError: (error) => {
      console.error("Update failed:", error);
    },
  });
};


// Global Macro APis
 const fetchDefaultValues = async (segmentCode: string, searchValue: string) => {
  const res = await apiConnector(
     "GET",
     `${apiBaseUrl}/admin/default-values`,
     null,
     undefined,
     {search: searchValue, segmentCode } // query params
   );
   return res.data; // unwrap response
};
export const useDefaultValues = (segmentCode: string, searchValue: string) => {
  return useQuery({
    queryKey: ["defaultValues", segmentCode, searchValue],
    queryFn: () => fetchDefaultValues(segmentCode,searchValue),
    enabled: !!segmentCode, // only call if segmentCode exists
    staleTime: 5 * 60 * 1000, // 5 mins
    gcTime: 10 * 60 * 1000,   // 10 mins
    retry: 2,
    refetchOnWindowFocus: false,
  });
};