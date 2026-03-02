import express from 'express';
import { 
  getCart, 
  addToCart, 
  updateCartItem, 
  removeFromCart, 
  checkout 
} from '../controllers/cartController.js';
import { verifyJWT, roleCheck } from '../middleware/authMiddleware.js';
import { checkMOQ, validateCartItem } from '../middleware/moqMiddleware.js';

const router = express.Router();

router.get('/', verifyJWT, roleCheck('buyer', 'vendor'), getCart);
router.post('/add', verifyJWT, roleCheck('buyer', 'vendor'), validateCartItem, addToCart);
router.put('/update', verifyJWT, roleCheck('buyer', 'vendor'), validateCartItem, updateCartItem);
router.delete('/remove/:productId', verifyJWT, roleCheck('buyer', 'vendor'), removeFromCart);
router.post('/checkout', verifyJWT, roleCheck('buyer', 'vendor'), checkMOQ, checkout);

export default router;
