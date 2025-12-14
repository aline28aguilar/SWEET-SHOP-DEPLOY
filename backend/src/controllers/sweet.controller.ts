import { Request, Response, NextFunction } from 'express';
import { Category } from '@prisma/client';
import { sweetService } from '../services';
import { sendSuccess, sendPaginatedSuccess } from '../utils/response';
import { CreateSweetInput, UpdateSweetInput } from '../utils/validation';

interface SweetParams {
  id: string;
}

interface SweetQuery {
  page?: string;
  limit?: string;
  category?: Category;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
}

interface SearchQuery extends SweetQuery {
  q?: string;
}

export class SweetController {
  async getAll(
    req: Request<{}, {}, {}, SweetQuery>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { page, limit, category, minPrice, maxPrice, inStock } = req.query;

      const pagination = {
        page: page ? parseInt(page, 10) : undefined,
        limit: limit ? parseInt(limit, 10) : undefined,
      };

      const filters = {
        category,
        minPrice: minPrice ? parseFloat(minPrice) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
        inStock: inStock === 'true' ? true : inStock === 'false' ? false : undefined,
      };

      const result = await sweetService.getAllSweets(pagination, filters);
      sendPaginatedSuccess(res, result.sweets, result.pagination, 'sweets');
    } catch (error) {
      next(error);
    }
  }

  async getById(
    req: Request<SweetParams>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const sweet = await sweetService.getSweetById(req.params.id);
      sendSuccess(res, sweet);
    } catch (error) {
      next(error);
    }
  }

  async search(
    req: Request<{}, {}, {}, SearchQuery>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { q, page, limit } = req.query;

      if (!q) {
        res.status(400).json({
          success: false,
          error: 'Search query is required',
        });
        return;
      }

      const pagination = {
        page: page ? parseInt(page, 10) : undefined,
        limit: limit ? parseInt(limit, 10) : undefined,
      };

      const result = await sweetService.searchSweets(q, pagination);
      sendPaginatedSuccess(res, result.sweets, result.pagination, 'sweets');
    } catch (error) {
      next(error);
    }
  }

  async create(
    req: Request<{}, {}, CreateSweetInput>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const sweet = await sweetService.createSweet(req.body);
      sendSuccess(res, sweet, 201);
    } catch (error) {
      next(error);
    }
  }

  async update(
    req: Request<SweetParams, {}, UpdateSweetInput>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const sweet = await sweetService.updateSweet(req.params.id, req.body);
      sendSuccess(res, sweet);
    } catch (error) {
      next(error);
    }
  }

  async delete(
    req: Request<SweetParams>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      await sweetService.deleteSweet(req.params.id);
      sendSuccess(res, null, 200, 'Sweet deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export const sweetController = new SweetController();
