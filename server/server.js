/**
 * Shop Management System - Backend Server
 * Main entry point for Express.js application
 */

require('dotenv').config();
require('express-async-errors');

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { connectDB, disconnectDB } = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const salesRoutes = require('./routes/sales');

// Initialize express app
const app = express();

// ============================================
// Middleware Setup
// ============================================

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// ============================================
// API Routes
// ============================================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API v1 routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/sales', salesRoutes);

// ============================================
// 404 and Error Handling
// ============================================

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// ============================================
// Server Initialization
// ============================================

const PORT = process.env.PORT || 5000;
let server;

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    console.log('✓ Connected to MongoDB');

    // Start express server
    server = app.listen(PORT, () => {
      console.log(`\n✅ Shop Management API Server Running`);
      console.log(`📍 Port: ${PORT}`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`📋 Base URL: http://localhost:${PORT}\n`);
      console.log('Available endpoints:');
      console.log('  GET    /api/health               - Server health check');
      console.log('  POST   /api/auth/register        - Register new user');
      console.log('  POST   /api/auth/login           - Login user');
      console.log('  GET    /api/products             - Get all products');
      console.log('  POST   /api/products             - Create product');
      console.log('  GET    /api/sales                - Get all sales');
      console.log('  POST   /api/sales                - Create sale\n');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// ============================================
// Graceful Shutdown
// ============================================

process.on('SIGTERM', async () => {
  console.log('\n⏹️  SIGTERM received. Shutting down gracefully...');
  if (server) {
    server.close(async () => {
      await disconnectDB();
      console.log('✓ Server closed and database disconnected');
      process.exit(0);
    });
  }
});

process.on('SIGINT', async () => {
  console.log('\n⏹️  SIGINT received. Shutting down gracefully...');
  if (server) {
    server.close(async () => {
      await disconnectDB();
      console.log('✓ Server closed and database disconnected');
      process.exit(0);
    });
  }
});

// ============================================
// Handle uncaught exceptions
// ============================================

process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('❌ Unhandled Rejection:', reason);
  process.exit(1);
});

// Start the server
startServer();

module.exports = app;
