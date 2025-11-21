import { apiConnector } from "@libs/services";
import { useQuery } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";

export type UpdateRdPayload = {
  name?: string;
  title?: string;
  address?: string;
  city?: string;
  county?: string;
  state?: string;
  zipCode?: string;
  homeTelephone?: string;
  mobileTelephone?: string;
  officeTelephone?: string;
  fax?: string;
  email?: string;
};
const BASE_URL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

export const useGetRD = (siteNumber: number, enabled: boolean) => {
  return useQuery({
    queryKey: ["useGetRD", siteNumber],
    queryFn: async () => {
      const response = await apiConnector(
        "GET",
        `${BASE_URL}/sites/${siteNumber}/rd`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );
      return response?.data?.data?.leader;
    },
    enabled: enabled && !!siteNumber, // prevents firing until valid siteNumber
  });
};

export const useUpdateRd = () => {
  return useMutation({
    mutationFn: async ({
      siteNumber,
      payload,
    }: {
      siteNumber: number;
      payload: UpdateRdPayload;
    }) => {
      if (!siteNumber || siteNumber <= 0) {
        throw new Error("Invalid site number");
      }

      const response = await apiConnector(
        "PATCH",
        `${BASE_URL}/sites/${siteNumber}/rd`,
        payload,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      // return the leader object only
      return response?.data?.data?.leader;
    },
  });
};
