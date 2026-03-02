import express from 'express';
import { getReorderSuggestions, createReorder } from '../controllers/reorderController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/suggestions', verifyJWT, roleCheck('buyer', 'vendor'), getReorderSuggestions);
router.post('/create', verifyJWT, roleCheck('buyer', 'vendor'), createReorder);

export default router;
