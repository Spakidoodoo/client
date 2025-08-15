// src/hooks/api/useTracks.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../api/axiosInstance.js';
import { ENDPOINTS } from '../../config/api.js';
import { queryKeys } from '../../config/queryKeys.js';

export const useTracks = (filters = {}) => {
  return useQuery({
    queryKey: queryKeys.tracks.list(filters),
    queryFn: async () => {
      const params = new URLSearchParams();
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value);
        }
      });
      
      const response = await axiosInstance.get(`${ENDPOINTS.TRACKS.BASE}?${params}`);
      return response.data;
    },
  });
};

export const useTrack = (id) => {
  return useQuery({
    queryKey: queryKeys.tracks.detail(id),
    queryFn: async () => {
      const response = await axiosInstance.get(`${ENDPOINTS.TRACKS.BASE}/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useTrackLyrics = (id) => {
  return useQuery({
    queryKey: queryKeys.tracks.lyrics(id),
    queryFn: async () => {
      const response = await axiosInstance.get(ENDPOINTS.TRACKS.LYRICS(id));
      return response.data;
    },
    enabled: !!id,
  });
};

export const useLikeTrack = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (trackId) => {
      const response = await axiosInstance.post(ENDPOINTS.TRACKS.LIKE(trackId));
      return response.data;
    },
    onSuccess: (data, trackId) => {
      // Update track detail cache
      queryClient.setQueryData(queryKeys.tracks.detail(trackId), (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          isLiked: data.isLiked,
          likesCount: data.likesCount,
        };
      });
      
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: queryKeys.tracks.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.discovery.all });
    },
  });
};

export const useUploadTrack = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (formData) => {
      const response = await axiosInstance.post(ENDPOINTS.TRACKS.BASE, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    },
    onSuccess: () => {
      // Invalidate tracks queries to refetch data
      queryClient.invalidateQueries({ queryKey: queryKeys.tracks.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.discovery.all });
    },
  });
};