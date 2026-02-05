# Shop Management System - Backend API

A production-ready Node.js/Express REST API for shop management with MongoDB database, JWT authentication, and role-based access control.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [Database Seeding](#database-seeding)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Authentication](#authentication)
- [Error Handling](#error-handling)
- [Development](#development)

## ✨ Features

- **User Management**
  - User registration and login
  - JWT token-based authentication
  - Password hashing with bcrypt
  - Role-based access control (Admin, Staff)
  - User profile management

- **Product Management**
  - Complete CRUD operations
  - Stock management
  - Low stock alerts
  - Product categorization
  - SKU tracking
  - Multi-category support

- **Sales Management**
  - Sales transaction creation
  - Automatic profit/loss calculation
  - Multiple payment methods
  - Stock deduction on sale
  - Sale cancellation with stock restoration
  - Detailed sales history

- **Analytics & Reports**
  - Daily sales reports
  - Monthly sales reports
  - Profit/loss summaries
  - Payment method analytics
  - Category-wise sales data

- **Security**
  - JWT authentication
  - Password hashing
  - CORS protection
  - Helmet security headers
  - Input validation
  - Error handling

## 🛠 Tech Stack

- **Runtime:** Node.js v14+
- **Framework:** Express.js v4.18.2
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (jsonwebtoken) + bcryptjs
- **Security:** Helmet, CORS
- **Validation:** express-validator
- **Development:** Nodemon

## 📦 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4+) or MongoDB Atlas account
- npm or yarn package manager

## 🚀 Installation

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   cp .env .env.local
   ```

## ⚙️ Configuration

Edit `.env` file with your configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
# MongoDB Atlas (Cloud)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shop_management

# Or Local MongoDB
# MONGODB_URI=mongodb://localhost:27017/shop_management

# JWT Configuration
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRE=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Admin Credentials (for seeding)
ADMIN_EMAIL=admin@shop.com
ADMIN_PASSWORD=Admin@123
```

### MongoDB Atlas Setup (Optional)

1. Create account at [mongodb.com](https://mongodb.com)
2. Create a new cluster
3. Add database user with password
4. Get connection string
5. Update `MONGODB_URI` in `.env`

## 🏃 Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### With Seeding (First Run)
```bash
npm run seed
npm run dev
```

Server will start on `http://localhost:5000`

## 🌱 Database Seeding

Populate database with sample data:

```bash
npm run seed
```

This creates:
- 3 test users (1 admin, 2 staff)
- 12 sample products across 8 categories
- 10 sample sales transactions

**Default Credentials:**
- Admin: `admin@shop.com` / `Admin@123`
- Staff: `staff1@shop.com` / `Staff@123`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

### Health Check

```
GET /health
Response: { success: true, message: "Server is running" }
```

---

## 🔐 Authentication Endpoints

### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "phone": "9876543210",
  "shopName": "My Shop"
}

Response: { success: true, token: "jwt_token", user: {...} }
```

### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: { success: true, token: "jwt_token", user: {...} }
```

### Get Current User
```
GET /auth/me
Authorization: Bearer <token>

Response: { success: true, data: { user details } }
```

### Update Profile
```
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "phone": "9876543210",
  "shopName": "Updated Shop Name"
}

Response: { success: true, message: "Profile updated", data: {...} }
```

### Change Password
```
PUT /auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "old_password",
  "newPassword": "new_password",
  "confirmPassword": "new_password"
}

Response: { success: true, message: "Password changed" }
```

---

## 📦 Product Endpoints

### Get All Products
```
GET /products?page=1&limit=20&category=Electronics&status=active
Authorization: Bearer <token>

Query Parameters:
- page: Page number (default: 1)
- limit: Items per page (default: 20, max: 100)
- category: Filter by category
- status: active/inactive/discontinued
- search: Text search in product name

Response: { success: true, data: [products], pagination: {...} }
```

### Get Product By ID
```
GET /products/:id
Authorization: Bearer <token>

Response: { success: true, data: { product details } }
```

### Create Product (Staff+)
```
POST /products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Product Name",
  "category": "Electronics",
  "brand": "Brand Name",
  "costPrice": 1000,
  "sellingPrice": 1500,
  "stock": 50,
  "warranty": "2 Years",
  "supplier": "Supplier Name",
  "sku": "SKU-001",
  "description": "Product description"
}

Response: { success: true, message: "Product created", data: {...} }
```

### Update Product (Staff+)
```
PUT /products/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "stock": 100,
  "sellingPrice": 1600
}

Response: { success: true, message: "Product updated", data: {...} }
```

### Delete Product (Admin only)
```
DELETE /products/:id
Authorization: Bearer <token>

Response: { success: true, message: "Product deleted" }
```

### Update Stock
```
PATCH /products/:id/stock
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 10,
  "action": "add" or "subtract"
}

Response: { success: true, message: "Stock updated", data: {...} }
```

### Get Low Stock Products
```
GET /products/low-stock/all
Authorization: Bearer <token>

Response: { success: true, count: 5, data: [low_stock_products] }
```

### Get Categories
```
GET /products/categories/list
Authorization: Bearer <token>

Response: { success: true, data: ["Electronics", "Clothing", ...] }
```

---

## 🧾 Sales Endpoints

### Create Sale (Staff+)
```
POST /sales
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "productId": "product_id_1",
      "quantity": 2
    },
    {
      "productId": "product_id_2",
      "quantity": 1
    }
  ],
  "discount": 100,
  "discountPercentage": 5,
  "tax": 50,
  "taxPercentage": 0,
  "paymentMethod": "cash",
  "customerName": "Customer Name",
  "customerPhone": "9876543210",
  "notes": "Additional notes"
}

Response: { success: true, message: "Sale created", data: { sale details with profit/loss } }
```

### Get All Sales
```
GET /sales?page=1&limit=20&startDate=2024-01-01&endDate=2024-01-31&status=completed
Authorization: Bearer <token>

Query Parameters:
- page: Page number
- limit: Items per page
- startDate: Start date (YYYY-MM-DD)
- endDate: End date (YYYY-MM-DD)
- status: completed/pending/cancelled/returned

Response: { success: true, data: [sales], pagination: {...} }
```

### Get Sale By ID
```
GET /sales/:id
Authorization: Bearer <token>

Response: { success: true, data: { sale details } }
```

### Cancel Sale (Staff+)
```
PATCH /sales/:id/cancel
Authorization: Bearer <token>

Response: { success: true, message: "Sale cancelled", data: {...} }
```

---

## 📊 Reports Endpoints (Admin only)

### Daily Sales Report
```
GET /sales/report/daily?date=2024-01-15
Authorization: Bearer <token>

Response: {
  success: true,
  report: {
    date: "2024-01-15",
    totalSales: 25,
    totalRevenue: 50000,
    totalCost: 35000,
    totalProfit: 15000,
    profitMargin: "30.00%"
  }
}
```

### Monthly Sales Report
```
GET /sales/report/monthly?year=2024&month=1
Authorization: Bearer <token>

Response: {
  success: true,
  report: {
    period: "2024-01",
    totalSales: 450,
    totalRevenue: 1200000,
    totalCost: 800000,
    totalProfit: 400000,
    profitMargin: "33.33%"
  }
}
```

### Payment Method Summary
```
GET /sales/report/payment-methods?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer <token>

Response: {
  success: true,
  data: {
    cash: { count: 150, total: 450000 },
    card: { count: 100, total: 350000 },
    online: { count: 50, total: 200000 }
  }
}
```

### Profit/Loss Summary
```
GET /sales/report/profit-loss?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer <token>

Response: {
  success: true,
  data: {
    totalRevenue: 1000000,
    totalCost: 700000,
    totalProfit: 300000,
    profitMargin: "30.00%",
    avgOrderValue: 2222.22,
    avgProfit: 666.67
  }
}
```

---

## 📁 Project Structure

```
server/
├── models/
│   ├── User.js              # User schema with auth methods
│   ├── Product.js           # Product schema with utilities
│   └── Sale.js              # Sale schema with calculations
│
├── controllers/
│   ├── authController.js    # Auth logic (register, login, profile)
│   ├── productController.js # Product CRUD operations
│   └── saleController.js    # Sales and reports logic
│
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── products.js          # Product routes
│   └── sales.js             # Sales and report routes
│
├── middleware/
│   ├── auth.js              # JWT verification & authorization
│   ├── errorHandler.js      # Global error handling
│   └── validation.js        # Input validation rules
│
├── config/
│   └── database.js          # MongoDB connection
│
├── utils/
│   └── seedData.js          # Database seeding utility
│
├── server.js                # Main server file
├── seed.js                  # Seed runner
├── package.json             # Dependencies
├── .env                     # Environment configuration
└── README.md                # This file
```

## 🔑 Authentication

### How JWT Works

1. User registers/logs in
2. Server creates JWT token (valid for 7 days)
3. Client stores token in local storage
4. Client sends token in `Authorization: Bearer <token>` header
5. Server verifies token and processes request
6. On token expiration, user must login again

### Token Payload
```json
{
  "id": "user_id",
  "email": "user@example.com",
  "role": "admin|staff",
  "iat": 1234567890,
  "exp": 1234654290
}
```

## 🚨 Error Handling

All errors return consistent JSON response:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Email already exists"
    }
  ]
}
```

### Common Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate entry)
- `500` - Server Error

## 🔧 Development

### Debugging

Enable detailed logging in development:

```bash
DEBUG=shop-api npm run dev
```

### Testing with Postman/Insomnia

1. Import API endpoints into Postman
2. Register a new user
3. Copy the JWT token
4. Add to Authorization header for protected endpoints
5. Test all operations

### Common Issues

**MongoDB Connection Error:**
- Check MongoDB is running
- Verify `MONGODB_URI` in .env
- For MongoDB Atlas, whitelist your IP

**JWT Token Invalid:**
- Token may have expired (regenerate by login)
- Check `JWT_SECRET` matches in .env
- Ensure token format: `Bearer <token>`

**CORS Error:**
- Update `CORS_ORIGIN` in .env to match frontend URL
- For local development: `http://localhost:3000`

## 📝 License

This project is part of the Shop Management System.

## 🤝 Support

For issues and questions, please refer to the main project documentation.
