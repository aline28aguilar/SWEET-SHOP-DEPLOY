import { z } from 'zod';
import { Category } from '@prisma/client';

// Auth Schemas
export const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

// Sweet Schemas
export const createSweetSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  category: z.nativeEnum(Category, { errorMap: () => ({ message: 'Invalid category' }) }),
  price: z.number().positive('Price must be positive'),
  quantity: z.number().int().nonnegative('Quantity cannot be negative'),
});

export const updateSweetSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  category: z.nativeEnum(Category).optional(),
  price: z.number().positive().optional(),
  quantity: z.number().int().nonnegative().optional(),
});

export const sweetIdSchema = z.object({
  id: z.string().uuid('Invalid sweet ID format'),
});

// Inventory Schemas
export const purchaseSchema = z.object({
  quantity: z.number().int().positive('Quantity must be a positive integer'),
});

export const restockSchema = z.object({
  quantity: z.number().int().positive('Quantity must be a positive integer'),
});

// Query Schemas
export const paginationSchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .pipe(z.number().int().positive()),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .pipe(z.number().int().positive().max(100)),
});

export const searchQuerySchema = z.object({
  q: z.string().min(1, 'Search query is required'),
});

export const sweetFiltersSchema = z.object({
  category: z.nativeEnum(Category).optional(),
  minPrice: z
    .string()
    .optional()
    .transform((val) => (val ? parseFloat(val) : undefined)),
  maxPrice: z
    .string()
    .optional()
    .transform((val) => (val ? parseFloat(val) : undefined)),
  inStock: z
    .string()
    .optional()
    .transform((val) => (val === 'true' ? true : val === 'false' ? false : undefined)),
});

// Type exports
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateSweetInput = z.infer<typeof createSweetSchema>;
export type UpdateSweetInput = z.infer<typeof updateSweetSchema>;
export type PurchaseInput = z.infer<typeof purchaseSchema>;
export type RestockInput = z.infer<typeof restockSchema>;
