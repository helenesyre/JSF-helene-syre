"use client";
/**
 * Source from:
 * How to fetch client-side data with TanStack Query
 * @publisher: Next.js
 * @date: 25 August 2026
 * accessed: 20 September 2026
 * link: https://nextjs.org/docs/app/guides/client-side-data-fetching/tanstack-query
 */

import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

let browserQueryClient: QueryClient | undefined;

// Function to get or create the QueryClient instance
function getQueryClient() {
  if (typeof window === "undefined") return new QueryClient();
  browserQueryClient ??= new QueryClient();
  return browserQueryClient;
}

// Providers component to wrap the application with necessary context providers
export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={getQueryClient()}>
      {children}
    </QueryClientProvider>
  );
}
