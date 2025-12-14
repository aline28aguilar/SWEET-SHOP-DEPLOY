import { Router } from 'express';
import authRoutes from './auth.routes';
import sweetRoutes from './sweet.routes';
import purchaseRoutes from './purchase.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/sweets', sweetRoutes);
router.use('/purchases', purchaseRoutes);

// Health check endpoint
router.get('/health', (_req, res) => {
  res.json({ 
    success: true, 
    message: 'Sweet Shop API is running',
    timestamp: new Date().toISOString(),
  });
});

export default router;
