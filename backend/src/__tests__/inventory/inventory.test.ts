/**
 * RED PHASE - Inventory Tests
 * These tests are written BEFORE implementation (TDD)
 * 
 * Commit: red(inventory): add failing tests for purchase and restock
 */

import request from 'supertest';
import app from '../../app';
import {
  setupTestDatabase,
  createTestUser,
  createTestSweets,
  getTestSweet,
  getOutOfStockSweet,
  testUsers,
  prisma,
} from '../helpers/testHelpers';

describe('Inventory API', () => {
  let userAccessToken: string;
  let adminAccessToken: string;

  beforeEach(async () => {
    await setupTestDatabase();
    
    await createTestUser(testUsers.user);
    await createTestUser(testUsers.admin);
    await createTestSweets();

    const userLoginRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: testUsers.user.email,
        password: testUsers.user.password,
      });
    userAccessToken = userLoginRes.body.data.accessToken;

    const adminLoginRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: testUsers.admin.email,
        password: testUsers.admin.password,
      });
    adminAccessToken = adminLoginRes.body.data.accessToken;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  // ==========================================
  // POST /api/sweets/:id/purchase
  // ==========================================
  describe('POST /api/sweets/:id/purchase', () => {
    it('should purchase a sweet and decrease quantity', async () => {
      const sweet = await getTestSweet();
      const initialQuantity = sweet.quantity;

      const response = await request(app)
        .post(`/api/sweets/${sweet.id}/purchase`)
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ quantity: 2 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.sweet.quantity).toBe(initialQuantity - 2);
      expect(response.body.data.purchase).toBeDefined();
      expect(response.body.data.purchase.quantity).toBe(2);
    });

    it('should return 400 for invalid quantity', async () => {
      const sweet = await getTestSweet();

      const response = await request(app)
        .post(`/api/sweets/${sweet.id}/purchase`)
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ quantity: 0 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for negative quantity', async () => {
      const sweet = await getTestSweet();

      const response = await request(app)
        .post(`/api/sweets/${sweet.id}/purchase`)
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ quantity: -5 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 when purchasing more than available', async () => {
      const sweet = await getTestSweet();

      const response = await request(app)
        .post(`/api/sweets/${sweet.id}/purchase`)
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ quantity: 9999 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('stock');
    });

    it('should return 400 when sweet is out of stock', async () => {
      const outOfStockSweet = await getOutOfStockSweet();

      const response = await request(app)
        .post(`/api/sweets/${outOfStockSweet.id}/purchase`)
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ quantity: 1 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('out of stock');
    });

    it('should return 404 for non-existent sweet', async () => {
      const response = await request(app)
        .post('/api/sweets/00000000-0000-0000-0000-000000000000/purchase')
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ quantity: 1 });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });

    it('should calculate correct total price', async () => {
      const sweet = await getTestSweet();
      const sweetDetails = await prisma.sweet.findUnique({
        where: { id: sweet.id },
      });

      const quantity = 3;
      const response = await request(app)
        .post(`/api/sweets/${sweet.id}/purchase`)
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ quantity });

      expect(response.status).toBe(200);
      expect(response.body.data.purchase.totalPrice).toBeCloseTo(
        sweetDetails!.price * quantity,
        2
      );
    });
  });

  // ==========================================
  // POST /api/sweets/:id/restock (Admin Only)
  // ==========================================
  describe('POST /api/sweets/:id/restock', () => {
    it('should restock a sweet (admin only)', async () => {
      const sweet = await getTestSweet();
      const initialQuantity = sweet.quantity;

      const response = await request(app)
        .post(`/api/sweets/${sweet.id}/restock`)
        .set('Authorization', `Bearer ${adminAccessToken}`)
        .send({ quantity: 50 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.quantity).toBe(initialQuantity + 50);
    });

    it('should return 403 when non-admin tries to restock', async () => {
      const sweet = await getTestSweet();

      const response = await request(app)
        .post(`/api/sweets/${sweet.id}/restock`)
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ quantity: 50 });

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid quantity', async () => {
      const sweet = await getTestSweet();

      const response = await request(app)
        .post(`/api/sweets/${sweet.id}/restock`)
        .set('Authorization', `Bearer ${adminAccessToken}`)
        .send({ quantity: 0 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for negative quantity', async () => {
      const sweet = await getTestSweet();

      const response = await request(app)
        .post(`/api/sweets/${sweet.id}/restock`)
        .set('Authorization', `Bearer ${adminAccessToken}`)
        .send({ quantity: -10 });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 404 for non-existent sweet', async () => {
      const response = await request(app)
        .post('/api/sweets/00000000-0000-0000-0000-000000000000/restock')
        .set('Authorization', `Bearer ${adminAccessToken}`)
        .send({ quantity: 50 });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });

    it('should restock out of stock sweet', async () => {
      const outOfStockSweet = await getOutOfStockSweet();

      const response = await request(app)
        .post(`/api/sweets/${outOfStockSweet.id}/restock`)
        .set('Authorization', `Bearer ${adminAccessToken}`)
        .send({ quantity: 100 });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.quantity).toBe(100);
    });
  });
});
