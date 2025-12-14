import { Sweet, Category } from '@prisma/client';
import { sweetRepository } from '../repositories';
import { CreateSweetDTO, UpdateSweetDTO, SweetFilters, PaginationParams } from '../types';
import { NotFoundError, BadRequestError } from '../utils/errors';
import { config } from '../config';

export interface SweetsListResult {
  sweets: Sweet[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export class SweetService {
  async getAllSweets(
    pagination?: Partial<PaginationParams>,
    filters?: SweetFilters
  ): Promise<SweetsListResult> {
    const page = pagination?.page || config.pagination.defaultPage;
    const limit = Math.min(
      pagination?.limit || config.pagination.defaultLimit,
      config.pagination.maxLimit
    );

    const { sweets, total } = await sweetRepository.findAll({ page, limit }, filters);

    return {
      sweets,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getSweetById(id: string): Promise<Sweet> {
    const sweet = await sweetRepository.findById(id);
    if (!sweet) {
      throw new NotFoundError('Sweet not found');
    }
    return sweet;
  }

  async searchSweets(
    query: string,
    pagination?: Partial<PaginationParams>
  ): Promise<SweetsListResult> {
    const page = pagination?.page || config.pagination.defaultPage;
    const limit = Math.min(
      pagination?.limit || config.pagination.defaultLimit,
      config.pagination.maxLimit
    );

    const { sweets, total } = await sweetRepository.search(query, { page, limit });

    return {
      sweets,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async createSweet(data: CreateSweetDTO): Promise<Sweet> {
    return sweetRepository.create(data);
  }

  async updateSweet(id: string, data: UpdateSweetDTO): Promise<Sweet> {
    const sweet = await sweetRepository.update(id, data);
    if (!sweet) {
      throw new NotFoundError('Sweet not found');
    }
    return sweet;
  }

  async deleteSweet(id: string): Promise<void> {
    const deleted = await sweetRepository.delete(id);
    if (!deleted) {
      throw new NotFoundError('Sweet not found');
    }
  }
}

export const sweetService = new SweetService();
