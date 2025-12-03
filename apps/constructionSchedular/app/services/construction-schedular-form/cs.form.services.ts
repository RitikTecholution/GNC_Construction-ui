import { apiConnector } from "@libs/services";
import { useQuery } from "@tanstack/react-query";
const BASE_URL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";
export const useConstructionSchedulerData = (estimateNumber: number) => {
  return useQuery({
    queryKey: ["construction-scheduler-data", estimateNumber],
    queryFn: async () => {
      console.log("Fetching construction scheduler data...");
      const response = await apiConnector(
        "GET",
        `${BASE_URL}/sites/${estimateNumber}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        }
      );
      console.log("Construction scheduler data fetched:", response.data);
      return response.data;
    },
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    refetchOnReconnect: true,
    retry: 3,
  });
};

export const useSiteConstructionDetails = (estimateNumber: number) => {
  return useQuery({
    queryKey: ["site-construction-details", estimateNumber],
    queryFn: async () => {
      console.log("Fetching site construction details...");
      const response = await apiConnector(
        "GET",
        `${BASE_URL}/projects/${estimateNumber}/details`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        }
      );
      console.log("Site construction details fetched:", response.data);
      return response.data;
    },
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    refetchOnReconnect: true,
    retry: 3,
  });
};

export const findSearchSite = async (
  searchTerm: string,
  selectedFilter: string,
  page: number
) => {

  try {
    const response = await apiConnector(
      "GET",
      `${BASE_URL}/sites`,
      null,
      {},
      {
        [selectedFilter]: searchTerm,
        PageSize: 50,
        page: 1,
      }
    );
    return response;
  } catch (error) {
    console.log("ERROR", error);
  }
};
