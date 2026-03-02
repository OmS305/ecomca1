import Trend from '../models/Trend.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const getTrendingProducts = async (req, res) => {
  try {
    const { region, category, minConfidence = 0 } = req.query;

    // Build filter
    const filter = {};
    if (region) filter.region = region;
    if (category) filter.category = category;
    if (minConfidence) filter.confidenceScore = { $gte: parseInt(minConfidence) };

    // Get trends
    let trends = await Trend.find(filter)
      .sort({ confidenceScore: -1 })
      .limit(20);

    // If no trends exist, generate mock trends
    if (trends.length === 0) {
      trends = await generateMockTrends(region, category);
    }

    // Format response
    const trendingProducts = trends.map(trend => ({
      id: trend._id,
      productId: trend.productId,
      productName: trend.productName,
      category: trend.category,
      region: trend.region,
      confidenceScore: trend.confidenceScore,
      trendStatus: trend.trendStatus,
      metrics: trend.metrics,
      weeklyGrowth: trend.weeklyGrowth,
      monthlyGrowth: trend.monthlyGrowth,
      predictedDemand: trend.predictedDemand
    }));

    res.status(200).json({
      trends: trendingProducts,
      filters: { region, category, minConfidence },
      count: trendingProducts.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTrendAnalysis = async (req, res) => {
  try {
    const { productId } = req.params;

    // Calculate trend metrics from order history
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const sixtyDaysAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000);

    const recentOrders = await Order.aggregate([
      {
        $match: {
          orderDate: { $gte: thirtyDaysAgo },
          'products.productId': productId
        }
      },
      {
        $unwind: '$products'
      },
      {
        $match: {
          'products.productId': productId
        }
      },
      {
        $group: {
          _id: null,
          totalQuantity: { $sum: '$products.quantity' },
          totalRevenue: { $sum: { $multiply: ['$products.price', '$products.quantity'] } }
        }
      }
    ]);

    const previousOrders = await Order.aggregate([
      {
        $match: {
          orderDate: { $gte: sixtyDaysAgo, $lt: thirtyDaysAgo },
          'products.productId': productId
        }
      },
      {
        $unwind: '$products'
      },
      {
        $match: {
          'products.productId': productId
        }
      },
      {
        $group: {
          _id: null,
          totalQuantity: { $sum: '$products.quantity' }
        }
      }
    ]);

    const recentQty = recentOrders[0]?.totalQuantity || 0;
    const previousQty = previousOrders[0]?.totalQuantity || 1;
    const growthRate = ((recentQty - previousQty) / previousQty) * 100;

    res.status(200).json({
      productId,
      analysis: {
        recentSales: recentQty,
        previousSales: previousQty,
        growthRate: Math.round(growthRate),
        revenue: recentOrders[0]?.totalRevenue || 0,
        trend: growthRate > 20 ? 'rising' : growthRate > 0 ? 'stable' : 'declining'
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getVisualCatalog = async (req, res) => {
  try {
    const { category, region, page = 1, limit = 12 } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (region) filter.region = region;

    // Mock product catalog with enhanced details
    const mockProducts = [
      {
        _id: '1',
        name: 'Premium Cotton Kurta Set',
        sku: 'CTN-KRT-001',
        category: 'Ethnic',
        region: 'Mumbai',
        price: 1250,
        margin: 35,
        image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800',
        images: [
          'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800',
          'https://images.unsplash.com/photo-1583391733981-e8c9e2f55e0e?w=800',
          'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800'
        ],
        description: 'Premium quality cotton kurta with intricate embroidery',
        sizes: [
          { size: 'S', stock: 45, available: true },
          { size: 'M', stock: 60, available: true },
          { size: 'L', stock: 55, available: true },
          { size: 'XL', stock: 40, available: true },
          { size: 'XXL', stock: 20, available: true }
        ],
        colors: ['White', 'Beige', 'Navy Blue'],
        material: '100% Cotton',
        brand: 'StyleStock Signature'
      },
      {
        _id: '2',
        name: 'Silk Saree Collection',
        sku: 'SLK-SAR-002',
        category: 'Ethnic',
        region: 'Bangalore',
        price: 3500,
        margin: 42,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800',
        images: [
          'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800',
          'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800'
        ],
        description: 'Elegant silk saree with traditional patterns',
        sizes: [
          { size: 'Free Size', stock: 30, available: true }
        ],
        colors: ['Red', 'Gold', 'Green', 'Blue'],
        material: 'Pure Silk',
        brand: 'Heritage Collection'
      },
      {
        _id: '3',
        name: 'Designer Lehenga',
        sku: 'DSG-LEH-003',
        category: 'Ethnic',
        region: 'Delhi',
        price: 5200,
        margin: 38,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
        images: [
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'
        ],
        description: 'Bridal designer lehenga with heavy work',
        sizes: [
          { size: 'S', stock: 10, available: true },
          { size: 'M', stock: 15, available: true },
          { size: 'L', stock: 12, available: true },
          { size: 'XL', stock: 8, available: true }
        ],
        colors: ['Red', 'Pink', 'Maroon'],
        material: 'Silk & Velvet',
        brand: 'Bridal Couture'
      },
      {
        _id: '4',
        name: 'Formal Shirt Bundle',
        sku: 'FRM-SHT-004',
        category: 'Western',
        region: 'Mumbai',
        price: 850,
        margin: 45,
        image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800',
        images: [
          'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800'
        ],
        description: 'Pack of 3 formal shirts for office wear',
        sizes: [
          { size: '38', stock: 50, available: true },
          { size: '40', stock: 70, available: true },
          { size: '42', stock: 60, available: true },
          { size: '44', stock: 40, available: true }
        ],
        colors: ['White', 'Blue', 'Black'],
        material: 'Cotton Blend',
        brand: 'Corporate Line'
      },
      {
        _id: '5',
        name: 'Denim Jeans Pack',
        sku: 'DNM-JNS-005',
        category: 'Western',
        region: 'Delhi',
        price: 1800,
        margin: 48,
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
        images: [
          'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800'
        ],
        description: 'Premium denim jeans - pack of 2',
        sizes: [
          { size: '28', stock: 25, available: true },
          { size: '30', stock: 40, available: true },
          { size: '32', stock: 50, available: true },
          { size: '34', stock: 45, available: true },
          { size: '36', stock: 30, available: true }
        ],
        colors: ['Blue', 'Black', 'Grey'],
        material: 'Stretch Denim',
        brand: 'Urban Fit'
      },
      {
        _id: '6',
        name: 'Summer Dress Collection',
        sku: 'SMR-DRS-006',
        category: 'Western',
        region: 'Chennai',
        price: 1450,
        margin: 36,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
        images: [
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'
        ],
        description: 'Light and breezy summer dresses',
        sizes: [
          { size: 'XS', stock: 20, available: true },
          { size: 'S', stock: 35, available: true },
          { size: 'M', stock: 40, available: true },
          { size: 'L', stock: 30, available: true },
          { size: 'XL', stock: 15, available: true }
        ],
        colors: ['Yellow', 'Pink', 'White', 'Mint'],
        material: 'Cotton Linen',
        brand: 'Summer Breeze'
      }
    ];

    // Apply filters
    let filteredProducts = mockProducts;
    if (category) {
      filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    if (region) {
      filteredProducts = filteredProducts.filter(p => p.region === region);
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    res.status(200).json({
      products: paginatedProducts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: filteredProducts.length,
        pages: Math.ceil(filteredProducts.length / limit)
      },
      filters: { category, region }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper function to generate mock trends
const generateMockTrends = async (region, category) => {
  const mockTrends = [
    {
      productName: 'Cotton Kurta Set',
      category: 'Ethnic',
      region: 'Mumbai',
      metrics: { salesGrowth: 85, regionSpike: 75, seasonFactor: 90 }
    },
    {
      productName: 'Silk Saree Collection',
      category: 'Ethnic',
      region: 'Bangalore',
      metrics: { salesGrowth: 78, regionSpike: 82, seasonFactor: 85 }
    },
    {
      productName: 'Designer Lehenga',
      category: 'Ethnic',
      region: 'Delhi',
      metrics: { salesGrowth: 92, regionSpike: 88, seasonFactor: 95 }
    },
    {
      productName: 'Formal Shirt Bundle',
      category: 'Western',
      region: 'Mumbai',
      metrics: { salesGrowth: 65, regionSpike: 70, seasonFactor: 60 }
    },
    {
      productName: 'Denim Jeans Pack',
      category: 'Western',
      region: 'Delhi',
      metrics: { salesGrowth: 72, regionSpike: 68, seasonFactor: 75 }
    },
    {
      productName: 'Summer Dress Collection',
      category: 'Western',
      region: 'Chennai',
      metrics: { salesGrowth: 88, regionSpike: 90, seasonFactor: 92 }
    }
  ];

  const trends = [];
  for (const mock of mockTrends) {
    if ((region && mock.region !== region) || (category && mock.category !== category)) {
      continue;
    }

    const trend = new Trend({
      productId: new mongoose.Types.ObjectId(),
      productName: mock.productName,
      category: mock.category,
      region: mock.region,
      metrics: mock.metrics,
      weeklyGrowth: Math.round(Math.random() * 30 + 10),
      monthlyGrowth: Math.round(Math.random() * 50 + 20),
      predictedDemand: Math.round(Math.random() * 1000 + 500)
    });

    trend.calculateConfidence();
    trends.push(trend);
  }

  return trends;
};
