import express from 'express';
import { getLoyaltyDashboard } from '../controllers/loyaltyController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard', verifyJWT, roleCheck('buyer', 'vendor'), getLoyaltyDashboard);

export default router;
