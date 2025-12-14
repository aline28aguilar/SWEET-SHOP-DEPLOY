import { Category } from '@prisma/client';

export interface CreateSweetDTO {
  name: string;
  category: Category;
  price: number;
  quantity: number;
}

export interface UpdateSweetDTO {
  name?: string;
  category?: Category;
  price?: number;
  quantity?: number;
}

export interface SweetFilters {
  category?: Category;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
