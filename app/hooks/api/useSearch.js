// src/hooks/api/useSearch.js
import { useQuery } from '@tanstack/react-query';
import { useMemo, useState, useEffect } from 'react';
import axiosInstance from '../../api/axiosInstance.js';
import { ENDPOINTS } from '../../config/api.js';
import { queryKeys } from '../../config/queryKeys.js';

export const useSearch = () => {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({});
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const searchResults = useQuery({
    queryKey: queryKeys.search.global(debouncedQuery, filters),
    queryFn: async () => {
      const params = new URLSearchParams();
      params.append('q', debouncedQuery);
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value);
        }
      });
      
      const response = await axiosInstance.get(`${ENDPOINTS.SEARCH}?${params}`);
      return response.data;
    },
    enabled: debouncedQuery.length > 2, // Only search if query is longer than 2 characters
  });

  return {
    query,
    setQuery,
    filters,
    setFilters,
    results: searchResults.data,
    isLoading: searchResults.isLoading,
    error: searchResults.error,
    isSearching: query !== debouncedQuery,
  };
};