import { PrismaClient, Role, Category } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export const testUsers = {
  admin: {
    email: 'testadmin@sweetshop.com',
    password: 'AdminPass123!',
    name: 'Test Admin',
    role: Role.ADMIN,
  },
  user: {
    email: 'testuser@sweetshop.com',
    password: 'UserPass123!',
    name: 'Test User',
    role: Role.USER,
  },
};

export const testSweets = [
  {
    name: 'Test Chocolate',
    category: Category.CHOCOLATE,
    price: 5.99,
    quantity: 10,
  },
  {
    name: 'Test Candy',
    category: Category.CANDY,
    price: 2.99,
    quantity: 20,
  },
  {
    name: 'Test Cake',
    category: Category.CAKE,
    price: 15.99,
    quantity: 5,
  },
  {
    name: 'Out of Stock Sweet',
    category: Category.OTHER,
    price: 1.99,
    quantity: 0,
  },
];

export async function setupTestDatabase(): Promise<void> {
  // Clean all tables
  await prisma.purchase.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.sweet.deleteMany();
  await prisma.user.deleteMany();
}

export async function createTestUser(
  userData: typeof testUsers.admin | typeof testUsers.user
): Promise<{ id: string; email: string; role: Role }> {
  const hashedPassword = await bcrypt.hash(userData.password, 10);
  const user = await prisma.user.create({
    data: {
      email: userData.email,
      password: hashedPassword,
      name: userData.name,
      role: userData.role,
    },
  });
  return { id: user.id, email: user.email, role: user.role };
}

export async function createTestSweets(): Promise<void> {
  await prisma.sweet.createMany({
    data: testSweets,
  });
}

export async function getTestSweet(): Promise<{ id: string; name: string; quantity: number }> {
  const sweet = await prisma.sweet.findFirst({
    where: { name: 'Test Chocolate' },
  });
  if (!sweet) throw new Error('Test sweet not found');
  return { id: sweet.id, name: sweet.name, quantity: sweet.quantity };
}

export async function getOutOfStockSweet(): Promise<{ id: string; name: string; quantity: number }> {
  const sweet = await prisma.sweet.findFirst({
    where: { name: 'Out of Stock Sweet' },
  });
  if (!sweet) throw new Error('Out of stock sweet not found');
  return { id: sweet.id, name: sweet.name, quantity: sweet.quantity };
}

export { prisma };
