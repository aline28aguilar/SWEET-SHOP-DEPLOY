import { Router } from 'express';
import { authController } from '../controllers';
import { validateBody } from '../middleware';
import { authenticate, loginRateLimiter } from '../middleware';
import { registerSchema, loginSchema, refreshTokenSchema } from '../utils/validation';

const router = Router();

// POST /api/auth/register
router.post(
  '/register',
  validateBody(registerSchema),
  authController.register.bind(authController)
);

// POST /api/auth/login
router.post(
  '/login',
  loginRateLimiter,
  validateBody(loginSchema),
  authController.login.bind(authController)
);

// POST /api/auth/refresh
router.post(
  '/refresh',
  validateBody(refreshTokenSchema),
  authController.refresh.bind(authController)
);

// POST /api/auth/logout
router.post(
  '/logout',
  authenticate,
  authController.logout.bind(authController)
);

// GET /api/auth/me
router.get(
  '/me',
  authenticate,
  authController.me.bind(authController)
);

export default router;
