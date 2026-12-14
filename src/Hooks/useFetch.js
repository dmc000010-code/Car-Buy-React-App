import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook to fetch data with loading, error, and refetch handling.
 * @param {string} url - The URL to fetch data from.
 * @param {Object} options - Optional fetch configuration options (headers, method, etc.).
 */
export const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Memoize options so object recreation in parent components doesn't trigger infinite rerenders
  const optionsString = JSON.stringify(options);

  const fetchData = useCallback(async (abortSignal) => {
    // Reset state before each request
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url, {
        ...JSON.parse(optionsString),
        signal: abortSignal,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      // Ignore abort errors caused by component cleanup
      if (err.name !== 'AbortError') {
        setError(err.message || 'An unknown error occurred');
      }
    } finally {
      setLoading(false);
    }
  }, [url, optionsString]);

  useEffect(() => {
    if (!url) return;

    // Create AbortController to handle memory leaks on unmount or rapid URL changes
    const controller = new AbortController();

    fetchData(controller.signal);

    // Cleanup function: abort fetch if component unmounts
    return () => {
      controller.abort();
    };
  }, [fetchData, url]);

  // Manual refetch function
  const refetch = useCallback(() => {
    const controller = new AbortController();
    fetchData(controller.signal);
  }, [fetchData]);

  return { data, loading, error, refetch };
};