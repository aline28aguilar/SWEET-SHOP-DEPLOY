import { Request, Response, NextFunction } from 'express';
import { inventoryService } from '../services';
import { sendSuccess } from '../utils/response';
import { PurchaseInput, RestockInput } from '../utils/validation';

interface SweetParams {
  id: string;
}

export class InventoryController {
  async purchase(
    req: Request<SweetParams, {}, PurchaseInput>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ success: false, error: 'Not authenticated' });
        return;
      }

      const result = await inventoryService.purchaseSweet(
        req.params.id,
        req.user.userId,
        req.body.quantity
      );
      sendSuccess(res, result);
    } catch (error) {
      next(error);
    }
  }

  async restock(
    req: Request<SweetParams, {}, RestockInput>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const sweet = await inventoryService.restockSweet(
        req.params.id,
        req.body.quantity
      );
      sendSuccess(res, sweet);
    } catch (error) {
      next(error);
    }
  }

  async getUserPurchases(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ success: false, error: 'Not authenticated' });
        return;
      }

      const purchases = await inventoryService.getUserPurchases(req.user.userId);
      sendSuccess(res, { purchases });
    } catch (error) {
      next(error);
    }
  }
}

export const inventoryController = new InventoryController();
