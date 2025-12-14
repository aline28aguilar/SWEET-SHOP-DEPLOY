import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../lib/axios';
import {
  Sweet,
  CreateSweetData,
  UpdateSweetData,
  PaginatedResponse,
  ApiResponse,
  PurchaseResult,
  SweetFilters,
} from '../types';

interface GetSweetsParams {
  page?: number;
  limit?: number;
  filters?: SweetFilters;
}

interface SearchSweetsParams {
  query: string;
  page?: number;
  limit?: number;
}

export const useSweets = ({ page = 1, limit = 12, filters }: GetSweetsParams = {}) => {
  const queryParams = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (filters?.category) queryParams.append('category', filters.category);
  if (filters?.minPrice !== undefined) queryParams.append('minPrice', String(filters.minPrice));
  if (filters?.maxPrice !== undefined) queryParams.append('maxPrice', String(filters.maxPrice));
  if (filters?.inStock !== undefined) queryParams.append('inStock', String(filters.inStock));

  return useQuery({
    queryKey: ['sweets', page, limit, filters],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<PaginatedResponse<Sweet>>>(
        `/sweets?${queryParams.toString()}`
      );
      return data.data!;
    },
  });
};

export const useSearchSweets = ({ query, page = 1, limit = 12 }: SearchSweetsParams) => {
  return useQuery({
    queryKey: ['sweets', 'search', query, page, limit],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<PaginatedResponse<Sweet>>>(
        `/sweets/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
      );
      return data.data!;
    },
    enabled: query.length > 0,
  });
};

export const useSweet = (id: string) => {
  return useQuery({
    queryKey: ['sweet', id],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<Sweet>>(`/sweets/${id}`);
      return data.data!;
    },
    enabled: !!id,
  });
};

export const useCreateSweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (sweetData: CreateSweetData) => {
      const { data } = await api.post<ApiResponse<Sweet>>('/sweets', sweetData);
      return data.data!;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      toast.success('Sweet created successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Failed to create sweet';
      toast.error(message);
    },
  });
};

export const useUpdateSweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data: sweetData }: { id: string; data: UpdateSweetData }) => {
      const { data } = await api.put<ApiResponse<Sweet>>(`/sweets/${id}`, sweetData);
      return data.data!;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      queryClient.invalidateQueries({ queryKey: ['sweet', variables.id] });
      toast.success('Sweet updated successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Failed to update sweet';
      toast.error(message);
    },
  });
};

export const useDeleteSweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/sweets/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      toast.success('Sweet deleted successfully!');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Failed to delete sweet';
      toast.error(message);
    },
  });
};

export const usePurchaseSweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, quantity }: { id: string; quantity: number }) => {
      const { data } = await api.post<ApiResponse<PurchaseResult>>(
        `/sweets/${id}/purchase`,
        { quantity }
      );
      return data.data!;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      queryClient.invalidateQueries({ queryKey: ['sweet', data.sweet.id] });
      toast.success(`Purchased ${data.purchase.quantity} ${data.sweet.name}!`);
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Purchase failed';
      toast.error(message);
    },
  });
};

export const useRestockSweet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, quantity }: { id: string; quantity: number }) => {
      const { data } = await api.post<ApiResponse<Sweet>>(
        `/sweets/${id}/restock`,
        { quantity }
      );
      return data.data!;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['sweets'] });
      queryClient.invalidateQueries({ queryKey: ['sweet', data.id] });
      toast.success(`Restocked ${data.name}!`);
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Restock failed';
      toast.error(message);
    },
  });
};
