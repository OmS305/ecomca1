import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { mockGSTVerification } from '../middleware/gstVerificationMiddleware.js';

export const registerUser = async (req, res) => {
  try {
    const { businessName, gstNumber, businessType, city, email, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { gstNumber: gstNumber.toUpperCase() }] });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists with this email or GST number' });
    }

    // Verify GST
    const gstVerification = await mockGSTVerification(gstNumber);

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
      businessName,
      gstNumber: gstNumber.toUpperCase(),
      businessType,
      city,
      email: email.toLowerCase(),
      password: hashedPassword,
      isVerified: gstVerification.isVerified,
      role: 'buyer'
    });

    // Generate token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        id: user._id,
        businessName: user.businessName,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        city: user.city
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        businessName: user.businessName,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        city: user.city
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPersonalizedDashboard = async (req, res) => {
  try {
    const userCity = req.user.city;

    // Mock product data with region-based recommendations
    const mockProducts = [
      { id: 1, name: 'Cotton Kurta Set', image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400', price: 1250, margin: 35, category: 'trending', region: 'Mumbai' },
      { id: 2, name: 'Silk Saree Collection', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400', price: 3500, margin: 42, category: 'trending', region: 'Bangalore' },
      { id: 3, name: 'Designer Lehenga', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400', price: 5200, margin: 38, category: 'recommended', region: 'Delhi' },
      { id: 4, name: 'Formal Shirt Bundle', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400', price: 850, margin: 45, category: 'fastMoving', region: 'Mumbai' },
      { id: 5, name: 'Ethnic Wear Combo', image: 'https://images.unsplash.com/photo-1583391733981-e8c9e2f55e0e?w=400', price: 2100, margin: 40, category: 'recommended', region: 'Bangalore' },
      { id: 6, name: 'Denim Jeans Pack', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', price: 1800, margin: 48, category: 'fastMoving', region: 'Delhi' },
      { id: 7, name: 'Summer Dress Collection', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400', price: 1450, margin: 36, category: 'trending', region: 'Chennai' },
      { id: 8, name: 'Winter Jacket Set', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', price: 3200, margin: 44, category: 'fastMoving', region: 'Delhi' }
    ];

    // Filter by region (prioritize user's city)
    const trendingProducts = mockProducts.filter(p => p.category === 'trending' && p.region === userCity).slice(0, 3);
    const recommendedProducts = mockProducts.filter(p => p.category === 'recommended').slice(0, 3);
    const fastMovingProducts = mockProducts.filter(p => p.category === 'fastMoving').slice(0, 4);

    res.status(200).json({
      user: {
        businessName: req.user.businessName,
        city: req.user.city,
        isVerified: req.user.isVerified
      },
      dashboard: {
        trending: trendingProducts.length > 0 ? trendingProducts : mockProducts.slice(0, 3),
        recommended: recommendedProducts,
        fastMoving: fastMovingProducts
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
