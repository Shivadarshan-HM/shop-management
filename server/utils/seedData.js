/**
 * Seed Data Utility
 * Populates database with initial data for testing and development
 */

const User = require('../models/User');
const Product = require('../models/Product');
const Sale = require('../models/Sale');

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Sale.deleteMany({});
    console.log('✓ Cleared existing data');

    // Create users
    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@shop.com',
        password: 'Admin@123',
        role: 'admin',
        shopName: 'My Shop',
        phone: '9876543210',
      },
      {
        name: 'Staff Member 1',
        email: 'staff1@shop.com',
        password: 'Staff@123',
        role: 'staff',
        shopName: 'My Shop',
        phone: '9876543211',
      },
      {
        name: 'Staff Member 2',
        email: 'staff2@shop.com',
        password: 'Staff@123',
        role: 'staff',
        shopName: 'My Shop',
        phone: '9876543212',
      },
    ]);
    console.log(`✓ Created ${users.length} users`);

    // Create products
    const products = await Product.create([
      // Electronics
      {
        name: 'Wireless Bluetooth Headphones',
        category: 'Electronics',
        brand: 'TechBrand',
        costPrice: 1500,
        sellingPrice: 2499,
        stock: 45,
        reorderLevel: 10,
        warranty: '2 Years',
        supplier: 'Tech Suppliers Inc',
        sku: 'TECH-001',
        description: 'High-quality wireless headphones with noise cancellation',
      },
      {
        name: 'USB-C Charging Cable',
        category: 'Electronics',
        brand: 'CablePro',
        costPrice: 200,
        sellingPrice: 399,
        stock: 150,
        reorderLevel: 50,
        warranty: '1 Year',
        supplier: 'Cable World',
        sku: 'TECH-002',
        description: 'Fast charging USB-C cable',
      },
      // Clothing
      {
        name: 'Cotton T-Shirt',
        category: 'Clothing',
        brand: 'StyleWear',
        costPrice: 300,
        sellingPrice: 699,
        stock: 200,
        reorderLevel: 30,
        warranty: 'No Warranty',
        supplier: 'Fashion House',
        sku: 'CLOTH-001',
        description: 'Comfortable 100% cotton t-shirt',
      },
      {
        name: 'Denim Jeans',
        category: 'Clothing',
        brand: 'DenimCo',
        costPrice: 1200,
        sellingPrice: 2499,
        stock: 80,
        reorderLevel: 20,
        warranty: 'No Warranty',
        supplier: 'Fashion House',
        sku: 'CLOTH-002',
        description: 'Premium quality denim jeans',
      },
      // Groceries
      {
        name: 'Organic Basmati Rice (1kg)',
        category: 'Groceries',
        brand: 'NatureFresh',
        costPrice: 150,
        sellingPrice: 249,
        stock: 500,
        reorderLevel: 100,
        warranty: 'No Warranty',
        supplier: 'Grain Suppliers',
        sku: 'GROC-001',
        description: 'Premium organic basmati rice',
      },
      {
        name: 'Olive Oil (500ml)',
        category: 'Groceries',
        brand: 'OliveGold',
        costPrice: 400,
        sellingPrice: 699,
        stock: 120,
        reorderLevel: 25,
        warranty: 'No Warranty',
        supplier: 'Food Imports Ltd',
        sku: 'GROC-002',
        description: 'Extra virgin olive oil',
      },
      // Home & Kitchen
      {
        name: 'Stainless Steel Cookware Set',
        category: 'Home & Kitchen',
        brand: 'KitchenPro',
        costPrice: 2500,
        sellingPrice: 4499,
        stock: 25,
        reorderLevel: 8,
        warranty: '5 Years',
        supplier: 'Kitchen Supply Co',
        sku: 'HOME-001',
        description: '8-piece non-stick cookware set',
      },
      {
        name: 'Glass Storage Containers Set',
        category: 'Home & Kitchen',
        brand: 'Container Plus',
        costPrice: 600,
        sellingPrice: 999,
        stock: 60,
        reorderLevel: 15,
        warranty: '2 Years',
        supplier: 'Home Goods Ltd',
        sku: 'HOME-002',
        description: 'Set of 6 glass storage containers with lids',
      },
      // Sports
      {
        name: 'Yoga Mat',
        category: 'Sports',
        brand: 'FitLife',
        costPrice: 400,
        sellingPrice: 799,
        stock: 100,
        reorderLevel: 20,
        warranty: '1 Year',
        supplier: 'Sports Equipment Co',
        sku: 'SPORT-001',
        description: 'Non-slip yoga mat 6mm thick',
      },
      {
        name: 'Dumbbells Set (10kg)',
        category: 'Sports',
        brand: 'StrongBuild',
        costPrice: 1800,
        sellingPrice: 2999,
        stock: 35,
        reorderLevel: 10,
        warranty: 'No Warranty',
        supplier: 'Fitness World',
        sku: 'SPORT-002',
        description: 'Adjustable dumbbells set',
      },
      // Books
      {
        name: 'JavaScript: The Good Parts',
        category: 'Books',
        brand: 'OReilly',
        costPrice: 400,
        sellingPrice: 699,
        stock: 30,
        reorderLevel: 8,
        warranty: 'No Warranty',
        supplier: 'Book Publishers',
        sku: 'BOOK-001',
        description: 'Programming guide for JavaScript',
      },
      {
        name: 'Atomic Habits',
        category: 'Books',
        brand: 'Penguin',
        costPrice: 350,
        sellingPrice: 599,
        stock: 50,
        reorderLevel: 10,
        warranty: 'No Warranty',
        supplier: 'Book Publishers',
        sku: 'BOOK-002',
        description: 'Best-selling self-help book',
      },
    ]);
    console.log(`✓ Created ${products.length} products`);

    // Create sample sales
    const sales = [];
    for (let i = 0; i < 10; i++) {
      const selectedProducts = products.slice(0, 3).map((product) => ({
        product: product._id,
        productName: product.name,
        quantity: Math.floor(Math.random() * 5) + 1,
        costPrice: product.costPrice,
        sellingPrice: product.sellingPrice,
      }));

      const sale = new Sale({
        items: selectedProducts,
        discount: Math.random() > 0.7 ? 100 : 0,
        discountPercentage: Math.random() > 0.7 ? 5 : 0,
        tax: 0,
        taxPercentage: 0,
        paymentMethod: ['cash', 'card', 'online'][Math.floor(Math.random() * 3)],
        customerName: `Customer ${i + 1}`,
        soldBy: users[Math.floor(Math.random() * users.length)]._id,
        saleDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random date in last 7 days
      });

      sale.calculateTotals();
      sales.push(sale);
    }

    await Sale.insertMany(sales);
    console.log(`✓ Created ${sales.length} sample sales`);

    console.log('✅ Database seeding completed successfully!\n');
    console.log('📝 Default Admin Account:');
    console.log('   Email: admin@shop.com');
    console.log('   Password: Admin@123\n');
    console.log('📝 Default Staff Account:');
    console.log('   Email: staff1@shop.com');
    console.log('   Password: Staff@123\n');
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    throw error;
  }
};

module.exports = seedDatabase;
