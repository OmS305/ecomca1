import Cart from '../models/Cart.js';
import { calculateMinimumOrderValue } from '../utils/moqCalculator.js';

export const checkMOQ = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ 
        message: 'Cart is empty',
        canCheckout: false 
      });
    }

    // Calculate current MOQ
    const { moq } = await calculateMinimumOrderValue(req.user._id, cart.items);
    
    // Calculate cart subtotal
    const subtotal = cart.items.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );

    if (subtotal < moq) {
      return res.status(400).json({
        message: 'Cart value below minimum order requirement',
        canCheckout: false,
        currentValue: subtotal,
        minimumRequired: moq,
        shortfall: moq - subtotal
      });
    }

    // MOQ met, proceed to checkout
    req.cartValue = subtotal;
    req.moq = moq;
    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const validateCartItem = (req, res, next) => {
  const { productId, quantity } = req.body;

  if (!productId) {
    return res.status(400).json({ message: 'Product ID is required' });
  }

  if (quantity && (quantity < 1 || !Number.isInteger(quantity))) {
    return res.status(400).json({ message: 'Quantity must be a positive integer' });
  }

  next();
};
