import express from 'express';
import { registerUser, loginUser, getPersonalizedDashboard } from '../controllers/authController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';
import { checkGSTFormat } from '../middleware/gstVerificationMiddleware.js';

const router = express.Router();

router.post('/register', checkGSTFormat, registerUser);
router.post('/login', loginUser);
router.get('/dashboard', verifyJWT, roleCheck('buyer', 'vendor'), getPersonalizedDashboard);

export default router;
