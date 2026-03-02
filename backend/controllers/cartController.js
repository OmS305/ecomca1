import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { calculateMinimumOrderValue, generateAssortmentSuggestions } from '../utils/moqCalculator.js';

export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user._id });
    
    if (!cart) {
      cart = await Cart.create({
        userId: req.user._id,
        items: [],
        subtotal: 0
      });
    }

    // Calculate MOQ
    const { moq, factors, explanation } = await calculateMinimumOrderValue(
      req.user._id, 
      cart.items
    );

    // Calculate subtotal
    const subtotal = cart.items.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );

    // Generate suggestions
    const suggestions = generateAssortmentSuggestions(cart.items);

    // Update cart
    cart.subtotal = subtotal;
    cart.minimumOrderValue = moq;
    cart.moqFactors = factors;
    await cart.save();

    res.status(200).json({
      cart: {
        items: cart.items,
        subtotal,
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      },
      moq: {
        value: moq,
        factors,
        explanation,
        progress: Math.min((subtotal / moq) * 100, 100),
        shortfall: Math.max(0, moq - subtotal),
        canCheckout: subtotal >= moq
      },
      suggestions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    // Find or create cart
    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      cart = await Cart.create({
        userId: req.user._id,
        items: []
      });
    }

    // Get product details (mock for now)
    const mockProduct = {
      _id: productId,
      name: 'Cotton Kurta Set',
      price: 1250,
      margin: 35,
      category: 'Ethnic',
      image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400'
    };

    // Check if item already exists
    const existingItemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({
        productId: mockProduct._id,
        name: mockProduct.name,
        price: mockProduct.price,
        quantity,
        margin: mockProduct.margin,
        category: mockProduct.category,
        image: mockProduct.image
      });
    }

    await cart.save();

    // Recalculate MOQ
    const { moq } = await calculateMinimumOrderValue(req.user._id, cart.items);
    const subtotal = cart.items.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );

    res.status(200).json({
      message: 'Item added to cart',
      cart: {
        items: cart.items,
        subtotal,
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      },
      moq: {
        value: moq,
        canCheckout: subtotal >= moq
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    if (quantity === 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();

    const { moq } = await calculateMinimumOrderValue(req.user._id, cart.items);
    const subtotal = cart.items.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );

    res.status(200).json({
      message: 'Cart updated',
      cart: {
        items: cart.items,
        subtotal,
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      },
      moq: {
        value: moq,
        canCheckout: subtotal >= moq
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(
      item => item.productId.toString() !== productId
    );

    await cart.save();

    const { moq } = await calculateMinimumOrderValue(req.user._id, cart.items);
    const subtotal = cart.items.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );

    res.status(200).json({
      message: 'Item removed from cart',
      cart: {
        items: cart.items,
        subtotal,
        itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
      },
      moq: {
        value: moq,
        canCheckout: subtotal >= moq
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const checkout = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Create order
    const order = await Order.create({
      userId: req.user._id,
      products: cart.items.map(item => ({
        productId: item.productId,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: cart.subtotal,
      status: 'pending',
      paymentStatus: 'pending'
    });

    // Clear cart
    cart.items = [];
    cart.subtotal = 0;
    await cart.save();

    res.status(201).json({
      message: 'Order placed successfully',
      order: {
        id: order._id,
        totalAmount: order.totalAmount,
        status: order.status
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
