import { useQuery } from '@tanstack/react-query';

export function useFetch(queryKey, fetchFn, options = {}) {
  return useQuery({ queryKey, queryFn: fetchFn, ...options });
}
