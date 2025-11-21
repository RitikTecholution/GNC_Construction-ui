import { QueryClient, DefaultOptions, QueryCache } from "@tanstack/react-query";

// Define default query options
const defaultQueryOptions: DefaultOptions = {
  queries: {
    retry: 1, // Retry failed queries 1 times
    refetchOnWindowFocus: false, // Avoid unnecessary refetching when window regains focus,
    refetchOnMount: true,
    refetchOnReconnect: true,
    staleTime: 0,
    gcTime: 0,
  },
  mutations: {
    retry: 1, // Retry failed mutations once
  },
};

// Create the QueryClient instance

export const queryClient = new QueryClient({
  defaultOptions: defaultQueryOptions,
  queryCache: new QueryCache({
    onError: (error) => {
      // Remove these lines if `showToast` is unnecessary
      // toast.error({
      //   description: error.message,
      //   type: 'error',
      //   toastId: error.message,
      // });
    },
  }),
  mutationCache: undefined,
});
