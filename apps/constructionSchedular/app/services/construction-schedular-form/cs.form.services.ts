import { apiConnector } from "@libs/services";
import { useQuery } from "@tanstack/react-query";
const BASE_URL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";
export const useConstructionSchedulerData = () => {
  return useQuery({
    queryKey: ["construction-scheduler-data"],
    queryFn: async () => {
      console.log("Fetching construction scheduler data...");
      const response = await apiConnector(
        "GET",
        `${BASE_URL}/sites/7739`, // Replace with your actual API endpoint
        undefined,
        { "Content-Type": "application/json" }
      );
      console.log("Construction scheduler data fetched:", response.data);
      return response.data;
    },
    // Optional: Configure query options
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
    refetchOnWindowFocus: false,
    retry: 3,
  });
};