import { QueryClient } from "@tanstack/react-query";

// Simplified QueryClient without backend API dependencies
// This is kept for compatibility but no API calls are made
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
