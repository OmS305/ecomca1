import express from 'express';
import { getCreditDashboard, recordPayment } from '../controllers/creditController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard', verifyJWT, roleCheck('buyer', 'vendor'), getCreditDashboard);
router.post('/payment', verifyJWT, roleCheck('buyer', 'vendor'), recordPayment);

export default router;
