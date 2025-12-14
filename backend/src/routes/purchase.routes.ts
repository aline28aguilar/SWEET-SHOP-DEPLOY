import { Router } from 'express';
import { inventoryController } from '../controllers';
import { authenticate } from '../middleware';

const router = Router();

// All routes require authentication
router.use(authenticate);

// GET /api/purchases
router.get('/', inventoryController.getUserPurchases.bind(inventoryController));

export default router;
