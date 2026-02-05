/**
 * Database Seeding Script
 * Run with: npm run seed
 */

require('dotenv').config();
const { connectDB, disconnectDB } = require('./config/database');
const seedDatabase = require('./utils/seedData');

const runSeed = async () => {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await connectDB();
    
    // Run seeding
    await seedDatabase();
    
    // Disconnect
    await disconnectDB();
    console.log('✓ Database disconnected');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    await disconnectDB();
    process.exit(1);
  }
};

runSeed();
