import { Sweet, Category, Prisma } from '@prisma/client';
import prisma from '../config/database';
import { CreateSweetDTO, UpdateSweetDTO, SweetFilters, PaginationParams } from '../types';

export class SweetRepository {
  async findAll(
    pagination: PaginationParams,
    filters?: SweetFilters
  ): Promise<{ sweets: Sweet[]; total: number }> {
    const { page, limit } = pagination;
    const skip = (page - 1) * limit;

    const where: Prisma.SweetWhereInput = {};

    if (filters?.category) {
      where.category = filters.category;
    }

    if (filters?.minPrice !== undefined || filters?.maxPrice !== undefined) {
      where.price = {};
      if (filters.minPrice !== undefined) {
        where.price.gte = filters.minPrice;
      }
      if (filters.maxPrice !== undefined) {
        where.price.lte = filters.maxPrice;
      }
    }

    if (filters?.inStock !== undefined) {
      where.quantity = filters.inStock ? { gt: 0 } : { equals: 0 };
    }

    const [sweets, total] = await Promise.all([
      prisma.sweet.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.sweet.count({ where }),
    ]);

    return { sweets, total };
  }

  async findById(id: string): Promise<Sweet | null> {
    return prisma.sweet.findUnique({
      where: { id },
    });
  }

  async search(
    query: string,
    pagination: PaginationParams
  ): Promise<{ sweets: Sweet[]; total: number }> {
    const { page, limit } = pagination;
    const skip = (page - 1) * limit;

    const where: Prisma.SweetWhereInput = {
      name: {
        contains: query,
        mode: 'insensitive',
      },
    };

    const [sweets, total] = await Promise.all([
      prisma.sweet.findMany({
        where,
        skip,
        take: limit,
        orderBy: { name: 'asc' },
      }),
      prisma.sweet.count({ where }),
    ]);

    return { sweets, total };
  }

  async create(data: CreateSweetDTO): Promise<Sweet> {
    return prisma.sweet.create({
      data,
    });
  }

  async update(id: string, data: UpdateSweetDTO): Promise<Sweet | null> {
    try {
      return await prisma.sweet.update({
        where: { id },
        data,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          return null;
        }
      }
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      await prisma.sweet.delete({
        where: { id },
      });
      return true;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          return false;
        }
      }
      throw error;
    }
  }

  async updateQuantity(id: string, quantityChange: number): Promise<Sweet | null> {
    try {
      return await prisma.sweet.update({
        where: { id },
        data: {
          quantity: {
            increment: quantityChange,
          },
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          return null;
        }
      }
      throw error;
    }
  }
}

export const sweetRepository = new SweetRepository();
