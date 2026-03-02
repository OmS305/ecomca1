import CreditProfile from '../models/CreditProfile.js';
import Order from '../models/Order.js';

export const getCreditDashboard = async (req, res) => {
  try {
    let credit = await CreditProfile.findOne({ userId: req.user._id });
    
    if (!credit) {
      credit = await CreditProfile.create({
        userId: req.user._id,
        creditLimit: 100000,
        availableCredit: 100000,
        usedCredit: 0,
        creditScore: 650
      });
    }
    
    // Calculate used credit from pending orders
    const pendingOrders = await Order.aggregate([
      {
        $match: {
          userId: req.user._id,
          paymentStatus: 'pending'
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$totalAmount' }
        }
      }
    ]);
    
    credit.usedCredit = pendingOrders[0]?.total || 0;
    credit.availableCredit = credit.creditLimit - credit.usedCredit;
    
    // Find next due payment
    const nextDue = await Order.findOne({
      userId: req.user._id,
      paymentStatus: 'pending'
    }).sort({ orderDate: 1 });
    
    if (nextDue) {
      const dueDate = new Date(nextDue.orderDate);
      dueDate.setDate(dueDate.getDate() + 30); // 30-day payment term
      credit.nextDueDate = dueDate;
      credit.nextDueAmount = nextDue.totalAmount;
    }
    
    await credit.save();
    
    res.status(200).json({
      creditLimit: credit.creditLimit,
      availableCredit: credit.availableCredit,
      usedCredit: credit.usedCredit,
      creditScore: credit.creditScore,
      utilizationRate: ((credit.usedCredit / credit.creditLimit) * 100).toFixed(1),
      nextDueDate: credit.nextDueDate,
      nextDueAmount: credit.nextDueAmount,
      paymentHistory: credit.paymentHistory.slice(-5)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const recordPayment = async (req, res) => {
  try {
    const { orderId, amount } = req.body;
    
    const order = await Order.findById(orderId);
    if (!order || order.userId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    const credit = await CreditProfile.findOne({ userId: req.user._id });
    if (!credit) {
      return res.status(404).json({ message: 'Credit profile not found' });
    }
    
    const dueDate = new Date(order.orderDate);
    dueDate.setDate(dueDate.getDate() + 30);
    const paidDate = new Date();
    
    const isOnTime = paidDate <= dueDate;
    const status = isOnTime ? 'on-time' : 'late';
    
    // Update payment history
    credit.paymentHistory.push({
      amount,
      dueDate,
      paidDate,
      status
    });
    
    if (isOnTime) {
      credit.onTimePaymentCount += 1;
    } else {
      credit.latePaymentCount += 1;
    }
    
    // Update credit score and limit
    credit.updateCreditScore();
    
    // Update order status
    order.paymentStatus = 'paid';
    await order.save();
    await credit.save();
    
    res.status(200).json({
      message: 'Payment recorded successfully',
      creditScore: credit.creditScore,
      creditLimit: credit.creditLimit,
      availableCredit: credit.availableCredit
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
