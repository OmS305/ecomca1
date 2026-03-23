import express from 'express';
import { getReorderSuggestions, createReorder } from '../controllers/reorderController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/suggestions', verifyJWT, roleCheck('buyer'), getReorderSuggestions);
router.post('/create', verifyJWT, roleCheck('buyer'), createReorder);

export default router;
