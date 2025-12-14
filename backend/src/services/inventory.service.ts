import { Sweet, Purchase } from '@prisma/client';
import { sweetRepository, purchaseRepository, userRepository } from '../repositories';
import { NotFoundError, BadRequestError } from '../utils/errors';

export interface PurchaseResult {
  sweet: Sweet;
  purchase: Purchase;
}

export class InventoryService {
  async purchaseSweet(
    sweetId: string,
    userId: string,
    quantity: number
  ): Promise<PurchaseResult> {
    // Ensure requesting user still exists (session might hold a deleted user)
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError('User not found. Please log in again.');
    }

    // Get the sweet
    const sweet = await sweetRepository.findById(sweetId);
    if (!sweet) {
      throw new NotFoundError('Sweet not found');
    }

    // Check if in stock
    if (sweet.quantity === 0) {
      throw new BadRequestError('Sweet is out of stock');
    }

    // Check if enough quantity
    if (sweet.quantity < quantity) {
      throw new BadRequestError(`Insufficient stock. Only ${sweet.quantity} items available`);
    }

    // Calculate total price
    const totalPrice = sweet.price * quantity;

    // Update quantity
    const updatedSweet = await sweetRepository.updateQuantity(sweetId, -quantity);
    if (!updatedSweet) {
      throw new NotFoundError('Sweet not found');
    }

    // Create purchase record
    const purchase = await purchaseRepository.create({
      userId,
      sweetId,
      quantity,
      totalPrice,
    });

    return {
      sweet: updatedSweet,
      purchase,
    };
  }

  async restockSweet(sweetId: string, quantity: number): Promise<Sweet> {
    // Get the sweet
    const sweet = await sweetRepository.findById(sweetId);
    if (!sweet) {
      throw new NotFoundError('Sweet not found');
    }

    // Update quantity
    const updatedSweet = await sweetRepository.updateQuantity(sweetId, quantity);
    if (!updatedSweet) {
      throw new NotFoundError('Sweet not found');
    }

    return updatedSweet;
  }

  async getUserPurchases(userId: string): Promise<Purchase[]> {
    return purchaseRepository.findByUserId(userId);
  }
}

export const inventoryService = new InventoryService();
