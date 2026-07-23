/**
 * src/providers/QueryProvider.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * TanStack Query (React Query) provider with production-ready defaults.
 *
 * DEFAULT CONFIGURATION:
 *   - staleTime: 5 minutes   — data won't be re-fetched if < 5min old
 *   - gcTime: 10 minutes     — inactive cache entries removed after 10min
 *   - retry: 2               — retry failed requests up to 2 times
 *   - retryDelay: exponential backoff (1s, 2s)
 *   - refetchOnWindowFocus: false — prevents refetch on app foreground (adjust per-query if needed)
 *
 * DEVTOOLS:
 *   React Query Devtools are only included in development builds.
 *   Install @tanstack/react-query-devtools if you want to use them.
 *
 * USAGE:
 *   Wrap your root layout with <QueryProvider>.
 *   Then use useQuery, useMutation, etc. anywhere in the tree.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React, { useState } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// ── QueryClient Factory ────────────────────────────────────────────────────

/**
 * Create a new QueryClient with shared defaults.
 * We use a factory function so each test/render can have its own instance.
 */
function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        /** Data is considered fresh for 5 minutes — no background refetch */
        staleTime: 5 * 60 * 1000,
        /** Remove cache entries 10 minutes after the last subscriber unmounts */
        gcTime: 10 * 60 * 1000,
        /** Retry up to 2 times on failure */
        retry: 2,
        /** Exponential backoff: 1s, 2s */
        retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
        /** Do NOT auto-refetch when the app comes to the foreground */
        refetchOnWindowFocus: false,
        /** Refetch when reconnected to network */
        refetchOnReconnect: true,
      },
      mutations: {
        /** Retry mutations once on failure */
        retry: 1,
      },
    },
  });
}

// ── Provider Component ─────────────────────────────────────────────────────

interface QueryProviderProps {
  children: React.ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps) {
  /**
   * useState ensures the QueryClient is only created once per component
   * lifecycle (not recreated on every render like useMemo sometimes can be).
   */
  const [queryClient] = useState(() => createQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
