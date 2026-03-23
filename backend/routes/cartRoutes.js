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

router.get('/', verifyJWT, roleCheck('buyer'), getCart);
router.post('/add', verifyJWT, roleCheck('buyer'), validateCartItem, addToCart);
router.put('/update', verifyJWT, roleCheck('buyer'), validateCartItem, updateCartItem);
router.delete('/remove/:productId', verifyJWT, roleCheck('buyer'), removeFromCart);
router.post('/checkout', verifyJWT, roleCheck('buyer'), checkMOQ, checkout);

export default router;
