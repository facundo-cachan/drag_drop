"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useLayout } from "@/providers";

import type { RequestResponse } from "@/app/types";

interface UseFetchOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  body?: unknown;
  headers?: HeadersInit;
  /**
   * Whether to automatically fetch data on component mount
   * @default true
   */
  autoFetch?: boolean;
}

interface UseFetchResult<T> extends RequestResponse<T> {
  loading: boolean;
  refetch: () => Promise<void>;
}

/**
 * Custom hook for fetching data from an API endpoint with state management
 * @template T - The expected type of the response data
 * @param {string} url - The API endpoint URL (relative or absolute)
 * @param {UseFetchOptions} options - Optional fetch configuration (method, body, headers, autoFetch)
 * @returns {UseFetchResult<T>} Object containing data, loading state, statusCode, message, and refetch function
 * @example
 * // Auto-fetch on mount
 * const { data, loading, statusCode, message, refetch } = useFetch<User>('/api/users/1');
 *
 * @example
 * // Manual fetch only
 * const { data, loading, refetch } = useFetch<User>('/api/users/1', { autoFetch: false });
 * // Later: await refetch();
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const useFetch = <T = any>(
  url: string,
  options?: UseFetchOptions,
): UseFetchResult<T> => {
  const { userAuth } = useLayout();
  const [data, setData] = useState<T | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);
  const [statusCode, setStatusCode] = useState<number>(200);
  const [message, setMessage] = useState<string>("");
  const abortControllerRef = useRef<AbortController | null>(null);

  const apiUrl =
    url && (url.startsWith("http://") || url.startsWith("https://"))
      ? url
      : `${process.env.NEXT_PUBLIC_RBAC_URL}/api/${url || ""}`;

  /**
   * Fetches data from the API endpoint
   * Handles loading state, error handling, and data transformation
   * Supports request cancellation via AbortController
   */
  const fetchData = useCallback(
    async function () {
      if (!apiUrl || apiUrl.trim() === "") {
        setStatusCode(400);
        setMessage("Invalid URL: URL parameter is required");
        setData(undefined);
        setLoading(false);
        return;
      }

      // Cancel any ongoing request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create new abort controller for this request
      abortControllerRef.current = new AbortController();

      setLoading(true);

      try {
        const response = await fetch(apiUrl, {
          method: options?.method || "GET",
          headers: {
            "Content-Type": "application/json",
            ...(userAuth?.access_token
              ? { Authorization: `Bearer ${userAuth?.access_token}` }
              : {}),
            ...options?.headers,
          },
          body: options?.body ? JSON.stringify(options.body) : undefined,
          signal: abortControllerRef.current.signal,
        });

        // Handle HTTP errors
        if (!response.ok) {
          setStatusCode(response.status);
          setMessage(`HTTP Error: ${response.status} ${response.statusText}`);
          setData(undefined);
          return;
        }

        // Parse response
        const responseData = await response.json();
        const responseBody = responseData.data;
        const finalStatusCode = responseData.statusCode || response.status;
        const finalMessage = responseData.message || response.statusText;

        setData(responseBody);
        setStatusCode(finalStatusCode);
        setMessage(finalMessage);
      } catch (err) {
        // Ignore abort errors
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        // Handle other errors
        const errorObj = err instanceof Error ? err : new Error(String(err));
        setStatusCode(500);
        setMessage(errorObj.message || "An unexpected error occurred");
        setData(undefined);
      } finally {
        setLoading(false);
      }
    },
    [
      apiUrl,
      options?.method,
      options?.body,
      options?.headers,
      userAuth?.access_token,
    ],
  );

  // Auto-fetch on mount if enabled (default: true)
  useEffect(() => {
    const shouldAutoFetch = options?.autoFetch !== false;

    if (shouldAutoFetch) {
      fetchData();
    }

    // Cleanup: abort ongoing request on unmount
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchData, options?.autoFetch]);

  return { data, loading, message, statusCode, refetch: fetchData };
};

export default useFetch;
