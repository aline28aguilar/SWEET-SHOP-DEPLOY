import { Purchase } from '@prisma/client';
import prisma from '../config/database';

export interface CreatePurchaseData {
  userId: string;
  sweetId: string;
  quantity: number;
  totalPrice: number;
}

export class PurchaseRepository {
  async create(data: CreatePurchaseData): Promise<Purchase> {
    return prisma.purchase.create({
      data,
    });
  }

  async findByUserId(userId: string): Promise<Purchase[]> {
    return prisma.purchase.findMany({
      where: { userId },
      include: {
        sweet: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string): Promise<Purchase | null> {
    return prisma.purchase.findUnique({
      where: { id },
      include: {
        sweet: true,
      },
    });
  }
}

export const purchaseRepository = new PurchaseRepository();
