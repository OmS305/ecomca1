import express from 'express';
import { 
  getTrendingProducts, 
  getTrendAnalysis, 
  getVisualCatalog 
} from '../controllers/trendController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/trending', verifyJWT, roleCheck('buyer', 'vendor', 'admin'), getTrendingProducts);
router.get('/analysis/:productId', verifyJWT, roleCheck('buyer', 'vendor', 'admin'), getTrendAnalysis);
router.get('/catalog', verifyJWT, roleCheck('buyer', 'vendor', 'admin'), getVisualCatalog);

export default router;
