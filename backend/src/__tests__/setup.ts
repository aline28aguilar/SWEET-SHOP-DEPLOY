/// <reference types="jest" />
import { PrismaClient } from '@prisma/client';

// Mock Prisma Client for testing
const prisma = new PrismaClient();

beforeAll(async () => {
  // Setup before all tests
  process.env.JWT_SECRET = 'test-jwt-secret';
  process.env.JWT_REFRESH_SECRET = 'test-jwt-refresh-secret';
  process.env.JWT_EXPIRES_IN = '15m';
  process.env.JWT_REFRESH_EXPIRES_IN = '7d';
});

afterAll(async () => {
  await prisma.$disconnect();
});

// Global test timeout
jest.setTimeout(30000);

export { prisma };
