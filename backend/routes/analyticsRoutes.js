import express from 'express';
import {
  getRegionWiseDemand,
  getSeasonalTrend,
  getTopProducts,
  getWarehouseOverview,
  suggestWarehouseReallocation,
  getDashboardSummary,
  getChurnRiskAccounts
} from '../controllers/analyticsController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';

const router = express.Router();

// All analytics routes require admin role
router.get('/region-demand', verifyJWT, roleCheck('admin'), getRegionWiseDemand);
router.get('/seasonal-trend', verifyJWT, roleCheck('admin'), getSeasonalTrend);
router.get('/top-products', verifyJWT, roleCheck('admin'), getTopProducts);
router.get('/warehouse-overview', verifyJWT, roleCheck('admin'), getWarehouseOverview);
router.get('/warehouse-suggestions', verifyJWT, roleCheck('admin'), suggestWarehouseReallocation);
router.get('/dashboard-summary', verifyJWT, roleCheck('admin'), getDashboardSummary);
router.get('/churn-risk', verifyJWT, roleCheck('admin'), getChurnRiskAccounts);

export default router;
