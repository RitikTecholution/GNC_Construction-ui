import { apiConnector } from "@libs/services";
import { useQuery } from "@tanstack/react-query";

const BASE_URL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

export const useGetProjectOptions = (enabled?: boolean) => {
  return useQuery({
    queryKey: ["useGetProjectOptions"],
    queryFn: async () => {
      const response = await apiConnector(
        "GET",
        `${BASE_URL}/projects/options`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data; // returning only the `data` block
    },
    enabled: enabled,
  });
};
