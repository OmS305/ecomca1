import express from 'express';
import { getCreditDashboard, recordPayment } from '../controllers/creditController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard', verifyJWT, roleCheck('buyer'), getCreditDashboard);
router.post('/payment', verifyJWT, roleCheck('buyer'), recordPayment);

export default router;
