import Loyalty from '../models/Loyalty.js';
import Order from '../models/Order.js';

export const getLoyaltyDashboard = async (req, res) => {
  try {
    let loyalty = await Loyalty.findOne({ userId: req.user._id });
    
    if (!loyalty) {
      loyalty = await Loyalty.create({
        userId: req.user._id,
        tier: 'Silver',
        annualPurchaseValue: 0,
        totalLifetimeValue: 0
      });
    }
    
    // Calculate annual purchase value
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    
    const annualOrders = await Order.aggregate([
      {
        $match: {
          userId: req.user._id,
          orderDate: { $gte: oneYearAgo },
          status: 'delivered'
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$totalAmount' }
        }
      }
    ]);
    
    loyalty.annualPurchaseValue = annualOrders[0]?.total || 0;
    loyalty.calculateTier();
    await loyalty.save();
    
    // Get tier benefits
    const benefits = getTierBenefits(loyalty.tier);
    
    res.status(200).json({
      tier: loyalty.tier,
      annualPurchaseValue: loyalty.annualPurchaseValue,
      nextTierThreshold: loyalty.nextTierThreshold,
      progress: loyalty.nextTierThreshold 
        ? (loyalty.annualPurchaseValue / loyalty.nextTierThreshold) * 100 
        : 100,
      benefits
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTierBenefits = (tier) => {
  const benefits = {
    Silver: [
      { name: '5% Discount', description: 'On all orders' },
      { name: 'Standard Support', description: '24-hour response time' },
      { name: 'Monthly Newsletter', description: 'Latest trends and offers' }
    ],
    Gold: [
      { name: '10% Discount', description: 'On all orders' },
      { name: 'Priority Support', description: '12-hour response time' },
      { name: 'Early Access', description: 'New collections 48hrs early' },
      { name: 'Free Shipping', description: 'On orders above ₹10,000' }
    ],
    Platinum: [
      { name: '15% Discount', description: 'On all orders' },
      { name: 'Dedicated Manager', description: 'Personal account manager' },
      { name: 'VIP Access', description: 'Exclusive collections' },
      { name: 'Free Shipping', description: 'On all orders' },
      { name: 'Extended Credit', description: '60-day payment terms' }
    ]
  };
  
  return benefits[tier] || benefits.Silver;
};
