import express from 'express';
import { 
  getTrendingProducts, 
  getTrendAnalysis, 
  getVisualCatalog 
} from '../controllers/trendController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/trending', verifyJWT, roleCheck('buyer', 'admin'), getTrendingProducts);
router.get('/analysis/:productId', verifyJWT, roleCheck('buyer', 'admin'), getTrendAnalysis);
router.get('/catalog', verifyJWT, roleCheck('buyer', 'admin'), getVisualCatalog);

export default router;
