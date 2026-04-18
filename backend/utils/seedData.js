import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Order from '../models/Order.js';
import Warehouse from '../models/Warehouse.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Trend from '../models/Trend.js';
import Loyalty from '../models/Loyalty.js';
import CreditProfile from '../models/CreditProfile.js';
import Cart from '../models/Cart.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '../.env') });

/* ================================================================
   PURGE — wipe every collection before re-seeding
   ================================================================ */
const purgeAll = async () => {
  const collections = [User, Product, Order, Trend, Warehouse, Loyalty, CreditProfile, Cart];
  for (const Model of collections) {
    await Model.deleteMany({});
  }
  console.log('🗑  All existing data purged');
};

/* ================================================================
   USERS — 1 admin  +  5 buyers  (password: Test@1234 for all)
   ================================================================ */
const seedUsers = async () => {
  const password = await bcrypt.hash('Test@1234', 12);

  const users = [
    {
      businessName: 'StyleStock Admin HQ',
      gstNumber: '27AABCS1234H1ZP',
      businessType: 'Wholesaler',
      city: 'Mumbai',
      email: 'admin@stylestock.pro',
      password,
      role: 'admin',
      isVerified: true,
      businessLicense: 'ADM-2024-001',
    },
    {
      businessName: 'Priya Boutique',
      gstNumber: '27AABCP5678K1ZQ',
      businessType: 'Retailer',
      city: 'Pune',
      email: 'priya@boutique.in',
      password,
      role: 'buyer',
      isVerified: true,
      businessLicense: 'MH-RET-2024-101',
    },
    {
      businessName: 'Rajan Fashion House',
      gstNumber: '24AABCR9012L1ZR',
      businessType: 'Retailer',
      city: 'Surat',
      email: 'rajan@fashionhouse.in',
      password,
      role: 'buyer',
      isVerified: true,
      businessLicense: 'GJ-RET-2024-202',
    },
    {
      businessName: 'Anita Ethnic Wear',
      gstNumber: '27AABCA3456M1ZS',
      businessType: 'Retailer',
      city: 'Nagpur',
      email: 'anita@ethnicwear.in',
      password,
      role: 'buyer',
      isVerified: true,
      businessLicense: 'MH-RET-2024-303',
    },
    {
      businessName: 'Delhi Designs Studio',
      gstNumber: '07AABCD7890N1ZT',
      businessType: 'Distributor',
      city: 'Delhi',
      email: 'studio@delhidesigns.in',
      password,
      role: 'buyer',
      isVerified: true,
      businessLicense: 'DL-DIS-2024-404',
    },
    {
      businessName: 'Chennai Silk Traders',
      gstNumber: '33AABCC1234P1ZU',
      businessType: 'Wholesaler',
      city: 'Chennai',
      email: 'trade@chennasilk.in',
      password,
      role: 'buyer',
      isVerified: false,        // not yet verified — to test the flow
      businessLicense: '',
    },
  ];

  const created = await User.insertMany(users);
  console.log(`✓ ${created.length} Users seeded (1 admin + ${created.length - 1} buyers)`);
  return created;
};

/* ================================================================
   PRODUCTS — 8 wholesale products
   ================================================================ */
const seedProducts = async () => {
  const products = [
    {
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
      description: 'Premium quality cotton kurta with intricate embroidery. Perfect for festive occasions.',
      sizes: [
        { size: 'S', stock: 45, available: true },
        { size: 'M', stock: 60, available: true },
        { size: 'L', stock: 55, available: true },
        { size: 'XL', stock: 40, available: true },
        { size: 'XXL', stock: 20, available: true }
      ],
      colors: ['White', 'Beige', 'Navy Blue', 'Maroon'],
      material: '100% Cotton',
      brand: 'StyleStock Signature',
      trending: true,
      fastMoving: true,
      recommended: true
    },
    {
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
      description: 'Elegant silk saree with traditional patterns and gold border.',
      sizes: [{ size: 'Free Size', stock: 30, available: true }],
      colors: ['Red', 'Gold', 'Green', 'Blue', 'Pink'],
      material: 'Pure Silk',
      brand: 'Heritage Collection',
      trending: true,
      recommended: true
    },
    {
      name: 'Designer Lehenga',
      sku: 'DSG-LEH-003',
      category: 'Ethnic',
      region: 'Delhi',
      price: 5200,
      margin: 38,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
      images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'],
      description: 'Bridal designer lehenga with heavy embroidery and stone work.',
      sizes: [
        { size: 'S', stock: 10, available: true },
        { size: 'M', stock: 15, available: true },
        { size: 'L', stock: 12, available: true },
        { size: 'XL', stock: 8, available: true }
      ],
      colors: ['Red', 'Pink', 'Maroon', 'Gold'],
      material: 'Silk & Velvet',
      brand: 'Bridal Couture',
      trending: true,
      fastMoving: false
    },
    {
      name: 'Formal Shirt Bundle',
      sku: 'FRM-SHT-004',
      category: 'Western',
      region: 'Mumbai',
      price: 850,
      margin: 45,
      image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800',
      images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800'],
      description: 'Pack of 3 formal shirts for office wear. Wrinkle-free fabric.',
      sizes: [
        { size: '38', stock: 50, available: true },
        { size: '40', stock: 70, available: true },
        { size: '42', stock: 60, available: true },
        { size: '44', stock: 40, available: true },
        { size: '46', stock: 25, available: true }
      ],
      colors: ['White', 'Blue', 'Black', 'Grey'],
      material: 'Cotton Blend',
      brand: 'Corporate Line',
      trending: false,
      fastMoving: true
    },
    {
      name: 'Denim Jeans Pack',
      sku: 'DNM-JNS-005',
      category: 'Western',
      region: 'Delhi',
      price: 1800,
      margin: 48,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
      images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=800'],
      description: 'Premium denim jeans - pack of 2. Stretchable and comfortable.',
      sizes: [
        { size: '28', stock: 25, available: true },
        { size: '30', stock: 40, available: true },
        { size: '32', stock: 50, available: true },
        { size: '34', stock: 45, available: true },
        { size: '36', stock: 30, available: true },
        { size: '38', stock: 20, available: true }
      ],
      colors: ['Blue', 'Black', 'Grey', 'Light Blue'],
      material: 'Stretch Denim',
      brand: 'Urban Fit',
      trending: false,
      fastMoving: true
    },
    {
      name: 'Summer Dress Collection',
      sku: 'SMR-DRS-006',
      category: 'Western',
      region: 'Chennai',
      price: 1450,
      margin: 36,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
      images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'],
      description: 'Light and breezy summer dresses. Perfect for hot weather.',
      sizes: [
        { size: 'XS', stock: 20, available: true },
        { size: 'S', stock: 35, available: true },
        { size: 'M', stock: 40, available: true },
        { size: 'L', stock: 30, available: true },
        { size: 'XL', stock: 15, available: true }
      ],
      colors: ['Yellow', 'Pink', 'White', 'Mint', 'Coral'],
      material: 'Cotton Linen',
      brand: 'Summer Breeze',
      trending: true,
      fastMoving: true
    },
    {
      name: 'Ethnic Wear Combo',
      sku: 'ETH-CMB-007',
      category: 'Ethnic',
      region: 'Bangalore',
      price: 2100,
      margin: 40,
      image: 'https://images.unsplash.com/photo-1583391733981-e8c9e2f55e0e?w=800',
      images: ['https://images.unsplash.com/photo-1583391733981-e8c9e2f55e0e?w=800'],
      description: 'Complete ethnic wear set with dupatta and accessories.',
      sizes: [
        { size: 'S', stock: 30, available: true },
        { size: 'M', stock: 45, available: true },
        { size: 'L', stock: 40, available: true },
        { size: 'XL', stock: 25, available: true }
      ],
      colors: ['Green', 'Orange', 'Purple', 'Teal'],
      material: 'Cotton Silk',
      brand: 'Festive Collection',
      trending: false,
      recommended: true
    },
    {
      name: 'Winter Jacket Set',
      sku: 'WNT-JKT-008',
      category: 'Western',
      region: 'Delhi',
      price: 3200,
      margin: 44,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
      images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800'],
      description: 'Warm winter jackets with inner lining. Water resistant.',
      sizes: [
        { size: 'M', stock: 35, available: true },
        { size: 'L', stock: 40, available: true },
        { size: 'XL', stock: 30, available: true },
        { size: 'XXL', stock: 20, available: true }
      ],
      colors: ['Black', 'Navy', 'Brown', 'Olive'],
      material: 'Polyester with Fleece',
      brand: 'Winter Essentials',
      trending: false,
      fastMoving: true
    }
  ];

  const createdProducts = await Product.insertMany(products);
  console.log(`✓ ${createdProducts.length} Products seeded`);
  return createdProducts;
};

/* ================================================================
   TRENDS — AI confidence scores for 6 products
   ================================================================ */
const seedTrends = async (products) => {
  const trends = [
    {
      productId: products[0]._id,
      productName: 'Premium Cotton Kurta Set',
      category: 'Ethnic',
      region: 'Mumbai',
      metrics: { salesGrowth: 85, regionSpike: 75, seasonFactor: 90 },
      weeklyGrowth: 25,
      monthlyGrowth: 68,
      predictedDemand: 850
    },
    {
      productId: products[1]._id,
      productName: 'Silk Saree Collection',
      category: 'Ethnic',
      region: 'Bangalore',
      metrics: { salesGrowth: 78, regionSpike: 82, seasonFactor: 85 },
      weeklyGrowth: 22,
      monthlyGrowth: 62,
      predictedDemand: 720
    },
    {
      productId: products[2]._id,
      productName: 'Designer Lehenga',
      category: 'Ethnic',
      region: 'Delhi',
      metrics: { salesGrowth: 92, regionSpike: 88, seasonFactor: 95 },
      weeklyGrowth: 30,
      monthlyGrowth: 78,
      predictedDemand: 950
    },
    {
      productId: products[3]._id,
      productName: 'Formal Shirt Bundle',
      category: 'Western',
      region: 'Mumbai',
      metrics: { salesGrowth: 65, regionSpike: 70, seasonFactor: 60 },
      weeklyGrowth: 15,
      monthlyGrowth: 45,
      predictedDemand: 600
    },
    {
      productId: products[4]._id,
      productName: 'Denim Jeans Pack',
      category: 'Western',
      region: 'Delhi',
      metrics: { salesGrowth: 72, regionSpike: 68, seasonFactor: 75 },
      weeklyGrowth: 18,
      monthlyGrowth: 52,
      predictedDemand: 680
    },
    {
      productId: products[5]._id,
      productName: 'Summer Dress Collection',
      category: 'Western',
      region: 'Chennai',
      metrics: { salesGrowth: 88, regionSpike: 90, seasonFactor: 92 },
      weeklyGrowth: 28,
      monthlyGrowth: 72,
      predictedDemand: 820
    }
  ];

  for (const trendData of trends) {
    const trend = new Trend(trendData);
    trend.calculateConfidence();
    await trend.save();
  }

  console.log(`✓ ${trends.length} Trends seeded with AI confidence scores`);
};

/* ================================================================
   WAREHOUSES — 4 regional hubs
   ================================================================ */
const seedWarehouses = async (products) => {
  const warehouses = [
    {
      name: 'Mumbai Central Warehouse',
      location: { city: 'Mumbai', state: 'Maharashtra', region: 'West' },
      capacity: 50000,
      currentStock: 42000,
      inventory: [
        { productId: products[0]._id, productName: products[0].name, quantity: 5000, lastRestocked: new Date() },
        { productId: products[1]._id, productName: products[1].name, quantity: 3000, lastRestocked: new Date() },
        { productId: products[2]._id, productName: products[2].name, quantity: 2000, lastRestocked: new Date() }
      ]
    },
    {
      name: 'Delhi North Hub',
      location: { city: 'Delhi', state: 'Delhi', region: 'North' },
      capacity: 45000,
      currentStock: 38000,
      inventory: [
        { productId: products[3]._id, productName: products[3].name, quantity: 6000, lastRestocked: new Date() },
        { productId: products[7]._id, productName: products[7].name, quantity: 4000, lastRestocked: new Date() }
      ]
    },
    {
      name: 'Bangalore Tech Park Warehouse',
      location: { city: 'Bangalore', state: 'Karnataka', region: 'South' },
      capacity: 40000,
      currentStock: 25000,
      inventory: [
        { productId: products[6]._id, productName: products[6].name, quantity: 3500, lastRestocked: new Date() },
        { productId: products[4]._id, productName: products[4].name, quantity: 4500, lastRestocked: new Date() }
      ]
    },
    {
      name: 'Kolkata East Depot',
      location: { city: 'Kolkata', state: 'West Bengal', region: 'East' },
      capacity: 35000,
      currentStock: 28000,
      inventory: [
        { productId: products[5]._id, productName: products[5].name, quantity: 3000, lastRestocked: new Date() }
      ]
    }
  ];

  await Warehouse.insertMany(warehouses);
  console.log(`✓ ${warehouses.length} Warehouses seeded`);
};

/* ================================================================
   ORDERS — 200 orders spread across the last 12 months
   ================================================================ */
const seedOrders = async (users, products) => {
  const buyers = users.filter((u) => u.role === 'buyer');
  const orders = [];
  const now = new Date();
  const statuses = ['confirmed', 'shipped', 'delivered'];

  for (let i = 0; i < 200; i++) {
    const buyer = buyers[Math.floor(Math.random() * buyers.length)];
    const product = products[Math.floor(Math.random() * products.length)];
    const quantity = Math.floor(Math.random() * 20) + 5;
    const daysAgo = Math.floor(Math.random() * 365);
    const orderDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    // Determine delivery date for delivered/shipped orders
    let deliveryDate = null;
    if (status === 'delivered') {
      deliveryDate = new Date(orderDate.getTime() + (Math.floor(Math.random() * 5) + 2) * 24 * 60 * 60 * 1000);
    }

    orders.push({
      userId: buyer._id,
      products: [{
        productId: product._id,
        name: product.name,
        quantity,
        price: product.price
      }],
      totalAmount: product.price * quantity,
      status,
      paymentStatus: Math.random() > 0.2 ? 'paid' : 'pending',
      orderDate,
      deliveryDate,
    });
  }

  await Order.insertMany(orders);
  console.log(`✓ 200 Orders seeded across 12 months`);
  return orders;
};

/* ================================================================
   LOYALTY — profiles for all buyers (tier based on order value)
   ================================================================ */
const seedLoyalty = async (users) => {
  const buyers = users.filter((u) => u.role === 'buyer');

  // Pre-assign tiers so the UI is interesting
  const tierData = [
    { tier: 'Platinum', annualPurchaseValue: 2400000, totalLifetimeValue: 5200000, points: 48000 },
    { tier: 'Gold',     annualPurchaseValue: 820000,  totalLifetimeValue: 1600000, points: 16400 },
    { tier: 'Gold',     annualPurchaseValue: 640000,  totalLifetimeValue: 980000,  points: 12800 },
    { tier: 'Silver',   annualPurchaseValue: 310000,  totalLifetimeValue: 420000,  points: 6200  },
    { tier: 'Silver',   annualPurchaseValue: 85000,   totalLifetimeValue: 85000,   points: 1700  },
  ];

  const benefitsByTier = {
    Silver: [
      { name: 'Standard Delivery', description: 'Free delivery on orders above ₹10,000' },
      { name: 'Basic Support', description: 'Email support within 48 hours' },
    ],
    Gold: [
      { name: 'Priority Delivery', description: 'Free express delivery on all orders' },
      { name: 'Priority Support', description: 'Phone & email support within 24 hours' },
      { name: 'Early Access', description: 'Early access to new collections' },
    ],
    Platinum: [
      { name: 'Same-Day Delivery', description: 'Same-day delivery in metro cities' },
      { name: 'Dedicated Manager', description: 'Personal account manager' },
      { name: 'Exclusive Previews', description: 'Pre-launch access to all collections' },
      { name: 'BNPL Priority', description: 'Credit limit up to ₹5 Lakh' },
    ],
  };

  const docs = buyers.map((buyer, idx) => {
    const data = tierData[idx] || tierData[tierData.length - 1];
    return {
      userId: buyer._id,
      tier: data.tier,
      annualPurchaseValue: data.annualPurchaseValue,
      totalLifetimeValue: data.totalLifetimeValue,
      points: data.points,
      benefits: benefitsByTier[data.tier],
      nextTierThreshold: data.tier === 'Silver' ? 500000 : data.tier === 'Gold' ? 2000000 : null,
    };
  });

  await Loyalty.insertMany(docs);
  console.log(`✓ ${docs.length} Loyalty profiles seeded (Silver / Gold / Platinum)`);
};

/* ================================================================
   CREDIT PROFILES — BNPL data for all buyers
   ================================================================ */
const seedCreditProfiles = async (users) => {
  const buyers = users.filter((u) => u.role === 'buyer');
  const now = new Date();

  const creditData = [
    // Platinum buyer — great credit
    { creditLimit: 500000, usedCredit: 120000, creditScore: 870, onTime: 24, late: 0 },
    // Gold buyer 1
    { creditLimit: 200000, usedCredit: 65000,  creditScore: 780, onTime: 14, late: 2 },
    // Gold buyer 2
    { creditLimit: 150000, usedCredit: 42000,  creditScore: 730, onTime: 10, late: 1 },
    // Silver buyer
    { creditLimit: 100000, usedCredit: 18000,  creditScore: 680, onTime: 5,  late: 1 },
    // New buyer — default
    { creditLimit: 100000, usedCredit: 0,      creditScore: 650, onTime: 0,  late: 0 },
  ];

  const docs = buyers.map((buyer, idx) => {
    const cd = creditData[idx] || creditData[creditData.length - 1];

    // build payment history
    const paymentHistory = [];
    for (let i = 0; i < cd.onTime + cd.late; i++) {
      const daysAgo = (cd.onTime + cd.late - i) * 30;
      const dueDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
      const isLate = i >= cd.onTime;                     // late ones at the end
      const paidDate = isLate
        ? new Date(dueDate.getTime() + 7 * 24 * 60 * 60 * 1000)
        : new Date(dueDate.getTime() - 2 * 24 * 60 * 60 * 1000);

      paymentHistory.push({
        amount: Math.floor(Math.random() * 30000) + 10000,
        dueDate,
        paidDate,
        status: isLate ? 'late' : 'on-time',
      });
    }

    return {
      userId: buyer._id,
      creditLimit: cd.creditLimit,
      availableCredit: cd.creditLimit - cd.usedCredit,
      usedCredit: cd.usedCredit,
      creditScore: cd.creditScore,
      paymentHistory,
      nextDueDate: new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000),
      nextDueAmount: cd.usedCredit > 0 ? Math.floor(cd.usedCredit * 0.3) : 0,
      latePaymentCount: cd.late,
      onTimePaymentCount: cd.onTime,
    };
  });

  await CreditProfile.insertMany(docs);
  console.log(`✓ ${docs.length} Credit profiles seeded (BNPL)`);
};

/* ================================================================
   CARTS — pre-fill carts for 2 buyers so the cart page isn't empty
   ================================================================ */
const seedCarts = async (users, products) => {
  const buyers = users.filter((u) => u.role === 'buyer');

  // Buyer 1 — 3 items
  const cart1Items = [
    {
      productId: products[0]._id,
      name: products[0].name,
      price: products[0].price,
      quantity: 12,
      margin: products[0].margin,
      category: products[0].category,
      size: 'M',
      image: products[0].image,
    },
    {
      productId: products[5]._id,
      name: products[5].name,
      price: products[5].price,
      quantity: 8,
      margin: products[5].margin,
      category: products[5].category,
      size: 'S',
      image: products[5].image,
    },
    {
      productId: products[3]._id,
      name: products[3].name,
      price: products[3].price,
      quantity: 20,
      margin: products[3].margin,
      category: products[3].category,
      size: '40',
      image: products[3].image,
    },
  ];
  const subtotal1 = cart1Items.reduce((s, i) => s + i.price * i.quantity, 0);

  // Buyer 2 — 2 items
  const cart2Items = [
    {
      productId: products[1]._id,
      name: products[1].name,
      price: products[1].price,
      quantity: 5,
      margin: products[1].margin,
      category: products[1].category,
      size: 'Free Size',
      image: products[1].image,
    },
    {
      productId: products[7]._id,
      name: products[7].name,
      price: products[7].price,
      quantity: 10,
      margin: products[7].margin,
      category: products[7].category,
      size: 'L',
      image: products[7].image,
    },
  ];
  const subtotal2 = cart2Items.reduce((s, i) => s + i.price * i.quantity, 0);

  await Cart.insertMany([
    { userId: buyers[0]._id, items: cart1Items, subtotal: subtotal1 },
    { userId: buyers[1]._id, items: cart2Items, subtotal: subtotal2 },
  ]);

  console.log(`✓ 2 Carts seeded with items`);
};

/* ================================================================
   MAIN — run everything in sequence
   ================================================================ */
const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📦 Connected to MongoDB');
    console.log('');

    // 1. Purge old data
    await purgeAll();
    console.log('');

    // 2. Seed fresh data
    const users    = await seedUsers();
    const products = await seedProducts();
    await seedTrends(products);
    await seedWarehouses(products);
    await seedOrders(users, products);
    await seedLoyalty(users);
    await seedCreditProfiles(users);
    await seedCarts(users, products);

    console.log('\n══════════════════════════════════════════');
    console.log('✅ All data seeded successfully!');
    console.log('══════════════════════════════════════════');
    console.log('');
    console.log('📋 Summary:');
    console.log(`   • ${users.length} Users (1 admin + ${users.length - 1} buyers)`);
    console.log(`   • ${products.length} Products`);
    console.log('   • 6 Trends with AI confidence scores');
    console.log('   • 4 Warehouses with inventory');
    console.log('   • 200 Orders across 12 months');
    console.log(`   • ${users.filter(u => u.role === 'buyer').length} Loyalty profiles`);
    console.log(`   • ${users.filter(u => u.role === 'buyer').length} Credit (BNPL) profiles`);
    console.log('   • 2 Pre-filled carts');
    console.log('');
    console.log('🔑 Login credentials (same password for all):');
    console.log('');
    console.log('   ADMIN');
    console.log('   Email   : admin@stylestock.pro');
    console.log('   Password: Test@1234');
    console.log('');
    console.log('   BUYERS');
    console.log('   Email   : priya@boutique.in       (Platinum tier, Pune)');
    console.log('   Email   : rajan@fashionhouse.in    (Gold tier, Surat)');
    console.log('   Email   : anita@ethnicwear.in      (Gold tier, Nagpur)');
    console.log('   Email   : studio@delhidesigns.in   (Silver tier, Delhi)');
    console.log('   Email   : trade@chennasilk.in      (Silver tier, Chennai — unverified)');
    console.log('   Password: Test@1234  (for all)');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
