/*
 * useApi.js — Custom Hook for API Calls with State Management
 *
 * A generic data-fetching hook that manages the 3 mandatory states:
 *   - Loading: data is being fetched
 *   - Error: something went wrong
 *   - Success: data is ready
 *
 * WHY THIS EXISTS:
 *   Every component that fetches data needs these 3 states.
 *   This hook eliminates repetitive useState/useEffect patterns.
 *
 *   When TanStack Query (React Query) is introduced:
 *     Replace useApi calls with useQuery / useMutation for
 *     automatic caching, refetching, and stale management.
 *     The service layer (projectService, etc.) stays the same
 *     — only the consuming hook changes.
 *
 * USAGE IN COMPONENTS:
 *   const { data, loading, error, refetch } = useApi(
 *     () => fetchProjects({ category: 'Full Stack' }),
 *     [category]
 *   );
 *
 * @param {Function} fetchFn — Async function that returns data
 * @param {Array} deps — Dependencies array (re-fetches when changed)
 * @param {object} options — { enabled: boolean (default true) }
 * @returns {{ data, loading, error, refetch }}
 */

import { useState, useEffect, useCallback, useRef } from 'react';

export function useApi(fetchFn, deps = [], options = {}) {
  const { enabled = true } = options;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Track if component is mounted (prevents state update on unmounted component)
  const mountedRef = useRef(true);

  const execute = useCallback(async () => {
    // Don't fetch if disabled
    if (!enabled) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await fetchFn();
      if (mountedRef.current) {
        setData(result);
        setLoading(false);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err.message || 'An unexpected error occurred');
        setLoading(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, ...deps]);

  useEffect(() => {
    mountedRef.current = true;
    execute();

    return () => {
      mountedRef.current = false;
    };
  }, [execute]);

  return { data, loading, error, refetch: execute };
}
