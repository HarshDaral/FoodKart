import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './db/connect.js';
import orderRoutes from './modules/order/orderRoutes.js';

// Import routes
import authRoutes from './modules/auth/authRoutes.js';
import userRoutes from './modules/user/userRoutes.js';
import foodRoutes from './modules/food/foodRoutes.js';
import cartRoutes from './modules/cart/cartRoutes.js';
// You can import foodRoutes, cartRoutes, orderRoutes next

dotenv.config();

const app = express();

// Connect to DB
connectDB().catch((err) => {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);       // for register, login
app.use('/api/users', userRoutes);      // for /profile and protected user info
app.use('/api/foods', foodRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('FoodKart API is running');
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

export default app;
