import { apiConnector } from "@libs/services";
import { useMutation } from "@tanstack/react-query";

const BASE_URL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

export function useDeleteParalegal() {
  return useMutation({
    mutationFn: async (paralegalId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/paralegals/${paralegalId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}

export function useDeleteRepresentative() {
  return useMutation({
    mutationFn: async (representativeId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/representatives/${representativeId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}

export function useDeleteLeaseStatus() {
  return useMutation({
    mutationFn: async (leaseStatusId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/lease-statuses/${leaseStatusId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}

export function useDeleteDistribution() {
  return useMutation({
    mutationFn: async (distributionId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/distributions/${distributionId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}

export function useDeleteSpaceCondition() {
  return useMutation({
    mutationFn: async (spaceConditionId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/space-conditions/${spaceConditionId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}

export function useDeleteProjectManager() {
  return useMutation({
    mutationFn: async (projectManagerId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/project-managers/${projectManagerId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}

export function useDeleteStorePlanner() {
  return useMutation({
    mutationFn: async (storePlannerId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/store-planners/${storePlannerId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}

export function useDeleteStoreFormat() {
  return useMutation({
    mutationFn: async (storeFormatId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/store-formats/${storeFormatId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}

export function useDeleteProjectStatus() {
  return useMutation({
    mutationFn: async (projectStatusId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/project-statuses/${projectStatusId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}

export function useDeleteCategory() {
  return useMutation({
    mutationFn: async (categoryId: string) => {
      const response = await apiConnector(
        "DELETE",
        `${BASE_URL}/projects/categories/${categoryId}`,
        undefined,
        {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      );

      return response.data?.data;
    },
  });
}
