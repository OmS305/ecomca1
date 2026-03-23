import Order from '../models/Order.js';
import Warehouse from '../models/Warehouse.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

export const getRegionWiseDemand = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    // Default to last 90 days if no date range provided
    const end = endDate ? new Date(endDate) : new Date();
    const start = startDate ? new Date(startDate) : new Date(end.getTime() - 90 * 24 * 60 * 60 * 1000);

    const regionDemand = await Order.aggregate([
      {
        $match: {
          orderDate: { $gte: start, $lte: end },
          status: { $in: ['confirmed', 'shipped', 'delivered'] }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      },
      {
        $group: {
          _id: '$user.city',
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$totalAmount' },
          avgOrderValue: { $avg: '$totalAmount' }
        }
      },
      {
        $sort: { totalRevenue: -1 }
      },
      {
        $limit: 10
      }
    ]);

    // Map cities to regions
    const regionMapping = {
      'Mumbai': 'West',
      'Delhi': 'North',
      'Bangalore': 'South',
      'Chennai': 'South',
      'Kolkata': 'East',
      'Hyderabad': 'South',
      'Pune': 'West',
      'Ahmedabad': 'West',
      'Jaipur': 'North',
      'Lucknow': 'North'
    };

    const regionData = regionDemand.map(item => ({
      city: item._id,
      region: regionMapping[item._id] || 'Other',
      orders: item.totalOrders,
      revenue: Math.round(item.totalRevenue),
      avgOrderValue: Math.round(item.avgOrderValue)
    }));

    res.status(200).json({
      data: regionData,
      period: { start, end }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSeasonalTrend = async (req, res) => {
  try {
    const { months = 12 } = req.query;
    
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - parseInt(months));

    const seasonalData = await Order.aggregate([
      {
        $match: {
          orderDate: { $gte: startDate },
          status: { $in: ['confirmed', 'shipped', 'delivered'] }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$orderDate' },
            month: { $month: '$orderDate' }
          },
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$totalAmount' },
          avgOrderValue: { $avg: '$totalAmount' }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const formattedData = seasonalData.map(item => ({
      month: `${monthNames[item._id.month - 1]} ${item._id.year}`,
      orders: item.totalOrders,
      revenue: Math.round(item.totalRevenue),
      avgOrderValue: Math.round(item.avgOrderValue)
    }));

    // Identify peak seasons
    const avgRevenue = formattedData.reduce((sum, d) => sum + d.revenue, 0) / formattedData.length;
    const peakMonths = formattedData.filter(d => d.revenue > avgRevenue * 1.2);

    res.status(200).json({
      data: formattedData,
      insights: {
        avgMonthlyRevenue: Math.round(avgRevenue),
        peakMonths: peakMonths.map(p => p.month),
        totalOrders: formattedData.reduce((sum, d) => sum + d.orders, 0)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTopProducts = async (req, res) => {
  try {
    const { limit = 10, period = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    const topProducts = await Order.aggregate([
      {
        $match: {
          orderDate: { $gte: startDate },
          status: { $in: ['confirmed', 'shipped', 'delivered'] }
        }
      },
      {
        $unwind: '$products'
      },
      {
        $group: {
          _id: '$products.name',
          totalQuantity: { $sum: '$products.quantity' },
          totalRevenue: { $sum: { $multiply: ['$products.price', '$products.quantity'] } },
          orderCount: { $sum: 1 },
          avgPrice: { $avg: '$products.price' }
        }
      },
      {
        $sort: { totalRevenue: -1 }
      },
      {
        $limit: parseInt(limit)
      }
    ]);

    const formattedData = topProducts.map((item, index) => ({
      rank: index + 1,
      productName: item._id,
      quantity: item.totalQuantity,
      revenue: Math.round(item.totalRevenue),
      orders: item.orderCount,
      avgPrice: Math.round(item.avgPrice)
    }));

    res.status(200).json({
      data: formattedData,
      period: `Last ${period} days`
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getWarehouseOverview = async (req, res) => {
  try {
    const warehouses = await Warehouse.find({ status: 'active' });

    // Calculate utilization for each warehouse
    warehouses.forEach(wh => wh.calculateUtilization());
    await Promise.all(warehouses.map(wh => wh.save()));

    const overview = warehouses.map(wh => ({
      id: wh._id,
      name: wh.name,
      location: `${wh.location.city}, ${wh.location.state}`,
      region: wh.location.region,
      capacity: wh.capacity,
      currentStock: wh.currentStock,
      utilizationRate: Math.round(wh.utilizationRate),
      status: wh.utilizationRate > 90 ? 'critical' : 
              wh.utilizationRate > 70 ? 'warning' : 'healthy',
      topProducts: wh.inventory.slice(0, 5).map(item => ({
        name: item.productName,
        quantity: item.quantity
      }))
    }));

    // Calculate overall metrics
    const totalCapacity = warehouses.reduce((sum, wh) => sum + wh.capacity, 0);
    const totalStock = warehouses.reduce((sum, wh) => sum + wh.currentStock, 0);
    const avgUtilization = (totalStock / totalCapacity) * 100;

    res.status(200).json({
      warehouses: overview,
      summary: {
        totalWarehouses: warehouses.length,
        totalCapacity,
        totalStock,
        avgUtilization: Math.round(avgUtilization),
        criticalWarehouses: overview.filter(w => w.status === 'critical').length
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const suggestWarehouseReallocation = async (req, res) => {
  try {
    // Get demand by region
    const regionDemand = await Order.aggregate([
      {
        $match: {
          orderDate: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
          status: { $in: ['confirmed', 'shipped', 'delivered'] }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: 'userId',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      },
      {
        $group: {
          _id: '$user.city',
          demand: { $sum: '$totalAmount' }
        }
      }
    ]);

    // Get warehouse capacity by region
    const warehouses = await Warehouse.find({ status: 'active' });
    
    const suggestions = [];

    // Simple reallocation logic
    warehouses.forEach(wh => {
      if (wh.utilizationRate > 85) {
        suggestions.push({
          warehouse: wh.name,
          location: wh.location.city,
          issue: 'High utilization',
          recommendation: 'Increase capacity or redistribute stock to nearby warehouses',
          priority: 'high'
        });
      } else if (wh.utilizationRate < 30) {
        suggestions.push({
          warehouse: wh.name,
          location: wh.location.city,
          issue: 'Low utilization',
          recommendation: 'Consider consolidating with nearby warehouse or increase regional marketing',
          priority: 'medium'
        });
      }
    });

    res.status(200).json({
      suggestions,
      timestamp: new Date()
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDashboardSummary = async (req, res) => {
  try {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    // Total orders and revenue
    const orderStats = await Order.aggregate([
      {
        $match: {
          orderDate: { $gte: thirtyDaysAgo }
        }
      },
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: '$totalAmount' },
          avgOrderValue: { $avg: '$totalAmount' }
        }
      }
    ]);

    // Total users
    const totalUsers = await User.countDocuments();
    const newUsers = await User.countDocuments({ 
      createdAt: { $gte: thirtyDaysAgo } 
    });

    // Active warehouses
    const activeWarehouses = await Warehouse.countDocuments({ status: 'active' });

    res.status(200).json({
      summary: {
        totalOrders: orderStats[0]?.totalOrders || 0,
        totalRevenue: Math.round(orderStats[0]?.totalRevenue || 0),
        avgOrderValue: Math.round(orderStats[0]?.avgOrderValue || 0),
        totalUsers,
        newUsers,
        activeWarehouses
      },
      period: 'Last 30 days'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getChurnRiskAccounts = async (req, res) => {
  try {
    const churnDays = parseInt(req.query.churnDays || 30, 10);
    const limit = parseInt(req.query.limit || 6, 10);
    const thresholdDate = new Date(Date.now() - churnDays * 24 * 60 * 60 * 1000);

    const atRiskAccounts = await Order.aggregate([
      {
        $match: {
          status: { $in: ['confirmed', 'shipped', 'delivered'] }
        }
      },
      {
        $group: {
          _id: '$userId',
          lastOrderDate: { $max: '$orderDate' },
          totalOrders: { $sum: 1 },
          totalSpend: { $sum: '$totalAmount' }
        }
      },
      {
        $match: {
          lastOrderDate: { $lte: thresholdDate }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      },
      {
        $match: {
          'user.role': 'buyer'
        }
      },
      {
        $sort: {
          lastOrderDate: 1
        }
      },
      {
        $limit: limit
      }
    ]);

    const data = atRiskAccounts.map((account) => {
      const daysSinceLastOrder = Math.max(
        churnDays,
        Math.floor((Date.now() - new Date(account.lastOrderDate).getTime()) / (1000 * 60 * 60 * 24))
      );

      let riskLevel = 'medium';
      if (daysSinceLastOrder >= 60) {
        riskLevel = 'critical';
      } else if (daysSinceLastOrder >= 45) {
        riskLevel = 'high';
      }

      return {
        userId: account._id,
        businessName: account.user.businessName,
        city: account.user.city,
        businessType: account.user.businessType,
        lastOrderDate: account.lastOrderDate,
        daysSinceLastOrder,
        totalOrders: account.totalOrders,
        totalSpend: Math.round(account.totalSpend),
        riskLevel,
        recommendedOffer: account.totalSpend > 250000 ? 'Exclusive restock incentive' : 'Win-back credit'
      };
    });

    res.status(200).json({
      data,
      churnDays,
      generatedAt: new Date()
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
