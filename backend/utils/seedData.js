import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Order from '../models/Order.js';
import Warehouse from '../models/Warehouse.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Trend from '../models/Trend.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '../.env') });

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

  await Product.deleteMany({});
  const createdProducts = await Product.insertMany(products);
  console.log('✓ Products seeded');
  return createdProducts;
};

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

  await Trend.deleteMany({});
  
  for (const trendData of trends) {
    const trend = new Trend(trendData);
    trend.calculateConfidence();
    await trend.save();
  }
  
  console.log('✓ Trends seeded');
};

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

  await Warehouse.deleteMany({});
  await Warehouse.insertMany(warehouses);
  console.log('✓ Warehouses seeded');
};

const seedOrders = async (products) => {
  // Get existing users
  const users = await User.find().limit(10);
  
  if (users.length === 0) {
    console.log('⚠ No users found. Please register users first.');
    return;
  }

  const orders = [];
  const now = new Date();

  // Generate orders for last 12 months
  for (let i = 0; i < 200; i++) {
    const randomUser = users[Math.floor(Math.random() * users.length)];
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    const quantity = Math.floor(Math.random() * 20) + 5;
    
    // Random date in last 12 months
    const daysAgo = Math.floor(Math.random() * 365);
    const orderDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);

    orders.push({
      userId: randomUser._id,
      products: [{
        productId: randomProduct._id,
        name: randomProduct.name,
        quantity,
        price: randomProduct.price
      }],
      totalAmount: randomProduct.price * quantity,
      status: ['confirmed', 'shipped', 'delivered'][Math.floor(Math.random() * 3)],
      paymentStatus: Math.random() > 0.3 ? 'paid' : 'pending',
      orderDate
    });
  }

  await Order.deleteMany({});
  await Order.insertMany(orders);
  console.log('✓ Orders seeded');
};

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const products = await seedProducts();
    await seedTrends(products);
    await seedWarehouses(products);
    await seedOrders(products);

    console.log('\n✓ All data seeded successfully!');
    console.log('\nSeeded:');
    console.log(`- ${products.length} Products`);
    console.log('- 6 Trends with AI confidence scores');
    console.log('- 4 Warehouses with inventory');
    console.log('- 200 Orders across 12 months');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
