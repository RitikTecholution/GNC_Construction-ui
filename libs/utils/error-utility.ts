import type { AxiosError } from "axios";

/**
 * Safely extracts an error message from an Axios error
 * @param error - Axios error object or any error
 * @returns string message
 */
export const getAxiosErrorMessage = (error: unknown): string => {
  if (!error) return "Unknown error";

  // Check if it's an AxiosError
  const axiosError = error as AxiosError<any>;
  if (axiosError?.response?.data?.error?.message) {
    return axiosError.response.data.error.message;
  }

  // Fallback to generic message
  if (axiosError?.message) return axiosError.message;

  return "An unknown error occurred";
};
