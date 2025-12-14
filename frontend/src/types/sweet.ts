export type Category = 
  | 'CHOCOLATE'
  | 'CANDY'
  | 'CAKE'
  | 'COOKIE'
  | 'ICE_CREAM'
  | 'PASTRY'
  | 'OTHER';

export interface Sweet {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  quantity: number;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSweetData {
  name: string;
  category: Category;
  price: number;
  quantity: number;
}

export interface UpdateSweetData {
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

export interface PaginatedResponse<T> {
  sweets: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface Purchase {
  id: string;
  quantity: number;
  totalPrice: number;
  sweet: Sweet;
  createdAt: string;
}

export interface PurchaseResult {
  sweet: Sweet;
  purchase: Purchase;
}
