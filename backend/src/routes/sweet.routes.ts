import { Router, RequestHandler } from 'express';
import { sweetController, inventoryController } from '../controllers';
import { authenticate, requireAdmin, validateBody, validateParams } from '../middleware';
import {
  createSweetSchema,
  updateSweetSchema,
  sweetIdSchema,
  purchaseSchema,
  restockSchema,
} from '../utils/validation';

const router = Router();

// PUBLIC ROUTES (no authentication required)
// GET /api/sweets
router.get('/', sweetController.getAll.bind(sweetController));

// GET /api/sweets/search
router.get('/search', sweetController.search.bind(sweetController));

// GET /api/sweets/:id
router.get(
  '/:id',
  validateParams(sweetIdSchema),
  sweetController.getById.bind(sweetController) as unknown as RequestHandler
);

// PROTECTED ROUTES (authentication required)

// POST /api/sweets (admin only)
router.post(
  '/',
  authenticate,
  requireAdmin,
  validateBody(createSweetSchema),
  sweetController.create.bind(sweetController)
);

// PUT /api/sweets/:id (admin only)
router.put(
  '/:id',
  authenticate,
  requireAdmin,
  validateParams(sweetIdSchema),
  validateBody(updateSweetSchema),
  sweetController.update.bind(sweetController) as unknown as RequestHandler
);

// DELETE /api/sweets/:id (admin only)
router.delete(
  '/:id',
  authenticate,
  requireAdmin,
  validateParams(sweetIdSchema),
  sweetController.delete.bind(sweetController) as unknown as RequestHandler
);

// POST /api/sweets/:id/purchase (authenticated users)
router.post(
  '/:id/purchase',
  authenticate,
  validateParams(sweetIdSchema),
  validateBody(purchaseSchema),
  inventoryController.purchase.bind(inventoryController) as unknown as RequestHandler
);

// POST /api/sweets/:id/restock (admin only)
router.post(
  '/:id/restock',
  authenticate,
  requireAdmin,
  validateParams(sweetIdSchema),
  validateBody(restockSchema),
  inventoryController.restock.bind(inventoryController) as unknown as RequestHandler
);

export default router;
