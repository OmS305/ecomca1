import Order from '../models/Order.js';

export const getReorderSuggestions = async (req, res) => {
  try {
    // Get user's order history
    const orders = await Order.find({
      userId: req.user._id,
      status: 'delivered'
    }).sort({ orderDate: -1 }).limit(50);
    
    if (orders.length === 0) {
      return res.status(200).json({ suggestions: [] });
    }
    
    // Analyze purchase patterns
    const productMap = new Map();
    
    orders.forEach(order => {
      order.products.forEach(product => {
        const key = product.productId?.toString() || product.name;
        
        if (!productMap.has(key)) {
          productMap.set(key, {
            productId: product.productId,
            name: product.name,
            price: product.price,
            purchases: [],
            totalQuantity: 0
          });
        }
        
        const data = productMap.get(key);
        data.purchases.push({
          date: order.orderDate,
          quantity: product.quantity
        });
        data.totalQuantity += product.quantity;
      });
    });
    
    // Calculate reorder suggestions
    const suggestions = [];
    const now = new Date();
    
    productMap.forEach((data, key) => {
      if (data.purchases.length < 2) return;
      
      // Calculate average days between purchases
      const sortedPurchases = data.purchases.sort((a, b) => a.date - b.date);
      let totalDays = 0;
      
      for (let i = 1; i < sortedPurchases.length; i++) {
        const daysDiff = (sortedPurchases[i].date - sortedPurchases[i-1].date) / (1000 * 60 * 60 * 24);
        totalDays += daysDiff;
      }
      
      const avgFrequency = totalDays / (sortedPurchases.length - 1);
      const lastPurchase = sortedPurchases[sortedPurchases.length - 1].date;
      const daysSinceLastPurchase = (now - lastPurchase) / (1000 * 60 * 60 * 24);
      
      // Estimate depletion (80% of average frequency)
      const estimatedDepletion = new Date(lastPurchase.getTime() + (avgFrequency * 0.8 * 24 * 60 * 60 * 1000));
      const daysUntilDepletion = (estimatedDepletion - now) / (1000 * 60 * 60 * 24);
      
      // Suggest reorder if within 7 days of depletion or already depleted
      if (daysUntilDepletion <= 7) {
        suggestions.push({
          productId: data.productId,
          name: data.name,
          price: data.price,
          lastPurchaseDate: lastPurchase,
          estimatedDepletion,
          avgQuantity: Math.round(data.totalQuantity / data.purchases.length),
          urgency: daysUntilDepletion <= 0 ? 'high' : daysUntilDepletion <= 3 ? 'medium' : 'low'
        });
      }
    });
    
    // Sort by urgency
    suggestions.sort((a, b) => {
      const urgencyOrder = { high: 0, medium: 1, low: 2 };
      return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
    });
    
    res.status(200).json({ suggestions: suggestions.slice(0, 6) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createReorder = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    
    // Find the product from previous orders
    const previousOrder = await Order.findOne({
      userId: req.user._id,
      'products.productId': productId
    }).sort({ orderDate: -1 });
    
    if (!previousOrder) {
      return res.status(404).json({ message: 'Product not found in order history' });
    }
    
    const product = previousOrder.products.find(p => p.productId.toString() === productId);
    
    const newOrder = await Order.create({
      userId: req.user._id,
      products: [{
        productId: product.productId,
        name: product.name,
        quantity: quantity || product.quantity,
        price: product.price
      }],
      totalAmount: product.price * (quantity || product.quantity),
      status: 'pending'
    });
    
    res.status(201).json({
      message: 'Reorder created successfully',
      order: newOrder
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
