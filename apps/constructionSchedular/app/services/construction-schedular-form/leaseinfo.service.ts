import { apiConnector } from "@libs/services";
import { useQuery } from "@tanstack/react-query";

const BASE_URL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

export const useLeaseInformation = (siteNumber: number, enabled?: boolean) => {
  return useQuery({
    queryKey: ["useLeaseInformation", siteNumber],
    queryFn: async () => {
      const response = await apiConnector(
        "GET",
        `${BASE_URL}/sites/${siteNumber}/lease-info`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data; // returning only the `data` block
    },
    enabled: enabled && !!siteNumber, // prevents firing until valid siteNumber
  });
};
