import Loyalty from '../models/Loyalty.js';
import User from '../models/User.js';

export const calculateMinimumOrderValue = async (userId, cartItems) => {
  const BASE_MOQ = 30000;
  let moq = BASE_MOQ;
  const factors = {
    baseAmount: BASE_MOQ,
    loyaltyDiscount: 0,
    marginAdjustment: 0,
    locationAdjustment: 0,
    seasonalAdjustment: 0
  };

  if (cartItems.length === 0) {
    return { moq, factors, explanation: [] };
  }

  const explanation = [];

  // Calculate total value and margin mix
  const totalValue = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalMargin = cartItems.reduce((sum, item) => sum + ((item.margin || 0) * item.quantity), 0);
  const avgMargin = totalMargin / cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Factor 1: Low margin items increase MOQ
  const lowMarginItems = cartItems.filter(item => (item.margin || 0) < 35);
  const lowMarginPercentage = (lowMarginItems.reduce((sum, item) => sum + item.quantity, 0) / 
                                cartItems.reduce((sum, item) => sum + item.quantity, 0)) * 100;

  if (lowMarginPercentage > 70) {
    const increase = BASE_MOQ * 0.2; // 20% increase
    moq += increase;
    factors.marginAdjustment = increase;
    explanation.push({
      factor: 'Low Margin Mix',
      impact: `+₹${increase.toLocaleString()}`,
      reason: `${lowMarginPercentage.toFixed(0)}% low margin items (>70% threshold)`
    });
  } else if (avgMargin > 45) {
    const decrease = BASE_MOQ * 0.1; // 10% decrease for high margin
    moq -= decrease;
    factors.marginAdjustment = -decrease;
    explanation.push({
      factor: 'High Margin Mix',
      impact: `-₹${decrease.toLocaleString()}`,
      reason: `Average margin ${avgMargin.toFixed(0)}% (excellent mix)`
    });
  }

  // Factor 2: Loyalty tier discount
  try {
    const loyalty = await Loyalty.findOne({ userId });
    if (loyalty) {
      let discount = 0;
      if (loyalty.tier === 'Platinum') {
        discount = BASE_MOQ * 0.15; // 15% discount
        explanation.push({
          factor: 'Platinum Loyalty',
          impact: `-₹${discount.toLocaleString()}`,
          reason: 'Premium tier benefit'
        });
      } else if (loyalty.tier === 'Gold') {
        discount = BASE_MOQ * 0.1; // 10% discount
        explanation.push({
          factor: 'Gold Loyalty',
          impact: `-₹${discount.toLocaleString()}`,
          reason: 'Valued customer benefit'
        });
      }
      moq -= discount;
      factors.loyaltyDiscount = -discount;
    }
  } catch (error) {
    console.error('Error fetching loyalty:', error);
  }

  // Factor 3: Remote location increases MOQ
  try {
    const user = await User.findById(userId);
    const remoteCities = ['Guwahati', 'Srinagar', 'Port Blair', 'Imphal', 'Shillong'];
    if (user && remoteCities.includes(user.city)) {
      const increase = BASE_MOQ * 0.15; // 15% increase
      moq += increase;
      factors.locationAdjustment = increase;
      explanation.push({
        factor: 'Remote Location',
        impact: `+₹${increase.toLocaleString()}`,
        reason: `Delivery to ${user.city} (logistics cost)`
      });
    }
  } catch (error) {
    console.error('Error fetching user:', error);
  }

  // Factor 4: Peak season adjustment (Oct-Dec, Feb-Mar)
  const currentMonth = new Date().getMonth() + 1;
  const peakMonths = [10, 11, 12, 2, 3]; // Oct, Nov, Dec, Feb, Mar
  if (peakMonths.includes(currentMonth)) {
    const increase = BASE_MOQ * 0.1; // 10% increase
    moq += increase;
    factors.seasonalAdjustment = increase;
    explanation.push({
      factor: 'Peak Season',
      impact: `+₹${increase.toLocaleString()}`,
      reason: 'High demand period (festival/wedding season)'
    });
  }

  // Ensure MOQ doesn't go below 15000 or above 50000
  moq = Math.max(15000, Math.min(50000, Math.round(moq)));

  return { moq, factors, explanation };
};

export const generateAssortmentSuggestions = (cartItems) => {
  const suggestions = [];

  // Check for size variety
  const sizeGroups = {};
  cartItems.forEach(item => {
    const baseProduct = item.name.split(' - ')[0]; // Remove size suffix
    if (!sizeGroups[baseProduct]) {
      sizeGroups[baseProduct] = [];
    }
    sizeGroups[baseProduct].push(item.size || 'Standard');
  });

  Object.entries(sizeGroups).forEach(([product, sizes]) => {
    const uniqueSizes = [...new Set(sizes)];
    if (uniqueSizes.length < 3) {
      suggestions.push({
        type: 'size-variety',
        title: 'Add More Sizes',
        description: `${product} available in ${3 - uniqueSizes.length} more sizes`,
        benefit: 'Better assortment reduces MOQ by 5%',
        impact: -1500
      });
    }
  });

  // Check for accessories
  const hasAccessories = cartItems.some(item => 
    item.category === 'Accessories' || 
    item.name.toLowerCase().includes('belt') ||
    item.name.toLowerCase().includes('scarf')
  );

  if (!hasAccessories && cartItems.length > 0) {
    suggestions.push({
      type: 'accessories',
      title: 'Add Accessories',
      description: 'Complete the look with matching accessories',
      benefit: 'High margin items reduce MOQ by 8%',
      impact: -2400
    });
  }

  // Check for complementary products
  const hasEthnic = cartItems.some(item => 
    item.name.toLowerCase().includes('kurta') ||
    item.name.toLowerCase().includes('saree')
  );
  const hasWestern = cartItems.some(item => 
    item.name.toLowerCase().includes('shirt') ||
    item.name.toLowerCase().includes('jeans')
  );

  if (hasEthnic && !hasWestern) {
    suggestions.push({
      type: 'category-mix',
      title: 'Mix Ethnic & Western',
      description: 'Add western wear for better category mix',
      benefit: 'Diverse assortment reduces MOQ by 10%',
      impact: -3000
    });
  }

  return suggestions.slice(0, 3); // Return top 3 suggestions
};
