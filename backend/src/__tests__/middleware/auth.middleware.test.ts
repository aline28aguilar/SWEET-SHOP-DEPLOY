/**
 * RED PHASE - Authentication Middleware Tests
 * These tests are written BEFORE implementation (TDD)
 * 
 * Commit: red(middleware): add failing tests for auth middleware
 */

import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../../app';
import {
  setupTestDatabase,
  createTestUser,
  testUsers,
  prisma,
} from '../helpers/testHelpers';

describe('Authentication Middleware', () => {
  let userAccessToken: string;
  let adminAccessToken: string;

  beforeEach(async () => {
    await setupTestDatabase();
    
    // Create users and get tokens
    await createTestUser(testUsers.user);
    await createTestUser(testUsers.admin);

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
  // Protected Routes - No Token
  // ==========================================
  describe('Protected Routes without Token', () => {
    it('should return 401 when no token is provided', async () => {
      const response = await request(app).get('/api/sweets');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('token');
    });

    it('should return 401 for invalid token format', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', 'InvalidFormat');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    it('should return 401 for malformed token', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', 'Bearer malformed-token');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });
  });

  // ==========================================
  // Protected Routes - Valid Token
  // ==========================================
  describe('Protected Routes with Valid Token', () => {
    it('should allow access with valid user token', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should allow access with valid admin token', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${adminAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });

  // ==========================================
  // Expired Token
  // ==========================================
  describe('Expired Token', () => {
    it('should return 401 for expired token', async () => {
      const expiredToken = jwt.sign(
        { userId: 'test-id', role: 'USER' },
        process.env.JWT_SECRET || 'test-secret',
        { expiresIn: '-1h' }
      );

      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${expiredToken}`);

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('expired');
    });
  });

  // ==========================================
  // Admin-Only Routes
  // ==========================================
  describe('Admin-Only Routes', () => {
    it('should return 403 when user tries to access admin route', async () => {
      // Create a sweet first
      await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminAccessToken}`)
        .send({
          name: 'Test Sweet',
          category: 'CHOCOLATE',
          price: 5.99,
          quantity: 10,
        });

      const sweetsRes = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userAccessToken}`);
      
      const sweetId = sweetsRes.body.data.sweets[0]?.id;

      if (sweetId) {
        const response = await request(app)
          .delete(`/api/sweets/${sweetId}`)
          .set('Authorization', `Bearer ${userAccessToken}`);

        expect(response.status).toBe(403);
        expect(response.body.success).toBe(false);
        expect(response.body.error).toContain('Admin');
      }
    });

    it('should allow admin to access admin-only routes', async () => {
      // Create and then delete a sweet as admin
      const createRes = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminAccessToken}`)
        .send({
          name: 'Sweet to Delete',
          category: 'CANDY',
          price: 2.99,
          quantity: 5,
        });

      const sweetId = createRes.body.data.id;

      const response = await request(app)
        .delete(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${adminAccessToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });
});
