import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance.js';
import { ENDPOINTS } from '../config/api.js';
import { queryKeys } from './queryKeys.js';

export const useDiscovery = () => {
  const trending = useQuery({
    queryKey: queryKeys.discovery.trending(),
    queryFn: async () => {
      const response = await axiosInstance.get(ENDPOINTS.DISCOVER.TRENDING);
      return response.data;
    },
  });

  const editorPicks = useQuery({
    queryKey: queryKeys.discovery.editorPicks(),
    queryFn: async () => {
      const response = await axiosInstance.get(ENDPOINTS.DISCOVER.EDITOR_PICKS);
      return response.data;
    },
  });

  const newReleases = useQuery({
    queryKey: queryKeys.discovery.newReleases(),
    queryFn: async () => {
      const response = await axiosInstance.get(ENDPOINTS.DISCOVER.NEW_RELEASES);
      return response.data;
    },
  });

 const recommended = useQuery({
  queryKey: queryKeys.discovery.recommended(),
  queryFn: async () => {
    try {
      const response = await axiosInstance.get(ENDPOINTS.DISCOVER.RECOMMENDED);
      return response.data ?? []; // Return empty array if data is undefined
    } catch (error) {
      console.error('Error fetching recommended content:', error);
      return []; // Return empty array on error
    }
  },
  enabled: typeof window !== 'undefined' && !!localStorage.getItem('accessToken'),
  placeholderData: [], // Provide initial empty array
  staleTime: 1000 * 60 * 5, // 5 minutes cache
  retry: 2, // Retry twice before failing
});

  return {
    trending,
    editorPicks,
    newReleases,
    recommended,
    isLoading: trending.isLoading || editorPicks.isLoading || newReleases.isLoading,
    error: trending.error || editorPicks.error || newReleases.error,
  };
};