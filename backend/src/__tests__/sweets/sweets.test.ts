/**
 * RED PHASE - Sweets CRUD Tests
 * These tests are written BEFORE implementation (TDD)
 * 
 * Commit: red(sweets): add failing tests for sweets CRUD operations
 */

import request from 'supertest';
import app from '../../app';
import {
  setupTestDatabase,
  createTestUser,
  createTestSweets,
  testUsers,
  testSweets,
  prisma,
} from '../helpers/testHelpers';

describe('Sweets API', () => {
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
  // GET /api/sweets
  // ==========================================
  describe('GET /api/sweets', () => {
    it('should return paginated list of sweets', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.sweets).toBeInstanceOf(Array);
      expect(response.body.data.pagination).toBeDefined();
      expect(response.body.data.pagination).toHaveProperty('page');
      expect(response.body.data.pagination).toHaveProperty('limit');
      expect(response.body.data.pagination).toHaveProperty('total');
      expect(response.body.data.pagination).toHaveProperty('totalPages');
    });

    it('should support pagination parameters', async () => {
      const response = await request(app)
        .get('/api/sweets?page=1&limit=2')
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.data.sweets.length).toBeLessThanOrEqual(2);
      expect(response.body.data.pagination.page).toBe(1);
      expect(response.body.data.pagination.limit).toBe(2);
    });

    it('should filter by category', async () => {
      const response = await request(app)
        .get('/api/sweets?category=CHOCOLATE')
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.data.sweets.every((s: { category: string }) => s.category === 'CHOCOLATE')).toBe(true);
    });
  });

  // ==========================================
  // GET /api/sweets/search
  // ==========================================
  describe('GET /api/sweets/search', () => {
    it('should search sweets by name', async () => {
      const response = await request(app)
        .get('/api/sweets/search?q=Chocolate')
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.sweets.length).toBeGreaterThan(0);
      expect(response.body.data.sweets.every((s: { name: string }) => 
        s.name.toLowerCase().includes('chocolate')
      )).toBe(true);
    });

    it('should return empty array for no matches', async () => {
      const response = await request(app)
        .get('/api/sweets/search?q=NonExistentSweet')
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.data.sweets).toHaveLength(0);
    });

    it('should return 400 when search query is missing', async () => {
      const response = await request(app)
        .get('/api/sweets/search')
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  // ==========================================
  // GET /api/sweets/:id
  // ==========================================
  describe('GET /api/sweets/:id', () => {
    it('should return a single sweet by id', async () => {
      const sweetsRes = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`);
      
      const sweetId = sweetsRes.body.data.sweets[0].id;

      const response = await request(app)
        .get(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(sweetId);
    });

    it('should return 404 for non-existent sweet', async () => {
      const response = await request(app)
        .get('/api/sweets/00000000-0000-0000-0000-000000000000')
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid UUID format', async () => {
      const response = await request(app)
        .get('/api/sweets/invalid-id')
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  // ==========================================
  // POST /api/sweets
  // ==========================================
  describe('POST /api/sweets', () => {
    const newSweet = {
      name: 'New Test Sweet',
      category: 'CHOCOLATE',
      price: 9.99,
      quantity: 25,
    };

    it('should create a new sweet (any authenticated user)', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send(newSweet);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(newSweet.name);
      expect(response.body.data.category).toBe(newSweet.category);
      expect(response.body.data.price).toBe(newSweet.price);
      expect(response.body.data.quantity).toBe(newSweet.quantity);
      expect(response.body.data).toHaveProperty('id');
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ name: 'Incomplete Sweet' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid category', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({
          ...newSweet,
          category: 'INVALID_CATEGORY',
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for negative price', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({
          ...newSweet,
          price: -5.99,
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for negative quantity', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({
          ...newSweet,
          quantity: -10,
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  // ==========================================
  // PUT /api/sweets/:id
  // ==========================================
  describe('PUT /api/sweets/:id', () => {
    it('should update an existing sweet', async () => {
      const sweetsRes = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`);
      
      const sweetId = sweetsRes.body.data.sweets[0].id;

      const response = await request(app)
        .put(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({
          name: 'Updated Sweet Name',
          price: 12.99,
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe('Updated Sweet Name');
      expect(response.body.data.price).toBe(12.99);
    });

    it('should return 404 for non-existent sweet', async () => {
      const response = await request(app)
        .put('/api/sweets/00000000-0000-0000-0000-000000000000')
        .set('Authorization', `Bearer ${userAccessToken}`)
        .send({ name: 'Updated Name' });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  // ==========================================
  // DELETE /api/sweets/:id (Admin Only)
  // ==========================================
  describe('DELETE /api/sweets/:id', () => {
    it('should delete a sweet (admin only)', async () => {
      const createRes = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminAccessToken}`)
        .send({
          name: 'Sweet to Delete',
          category: 'CANDY',
          price: 1.99,
          quantity: 5,
        });

      const sweetId = createRes.body.data.id;

      const response = await request(app)
        .delete(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${adminAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('deleted');

      // Verify deletion
      const getResponse = await request(app)
        .get(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${adminAccessToken}`);

      expect(getResponse.status).toBe(404);
    });

    it('should return 403 when non-admin tries to delete', async () => {
      const sweetsRes = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`);
      
      const sweetId = sweetsRes.body.data.sweets[0].id;

      const response = await request(app)
        .delete(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });
  });
});
