# 🛍️ Shop Management System - Complete Project

## 📖 Project Overview

A complete shop management system with:
- ✅ **Frontend**: Modern HTML/CSS/JavaScript dashboard
- ✅ **Backend**: Production-ready Node.js/Express API
- ✅ **Database**: MongoDB with comprehensive schema
- ✅ **Authentication**: JWT-based secure login
- ✅ **Reports**: Sales analytics and profit/loss tracking

---

## 📦 Project Structure

```
Shop managment/
├── frontend/                 # HTML/CSS/JS Dashboard
│   ├── login.html
│   ├── dashboard.html
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── [12 additional files]
│
└── server/                   # Node.js Backend API
    ├── models/              # MongoDB Schemas
    │   ├── User.js
    │   ├── Product.js
    │   └── Sale.js
    │
    ├── controllers/         # Business Logic
    │   ├── authController.js
    │   ├── productController.js
    │   └── saleController.js
    │
    ├── routes/              # API Endpoints
    │   ├── auth.js
    │   ├── products.js
    │   └── sales.js
    │
    ├── middleware/          # Request Processing
    │   ├── auth.js          # JWT verification
    │   ├── errorHandler.js  # Error handling
    │   └── validation.js    # Input validation
    │
    ├── config/
    │   └── database.js      # MongoDB connection
    │
    ├── utils/
    │   └── seedData.js      # Sample data
    │
    ├── server.js            # Main entry point
    ├── seed.js              # Seed runner
    ├── package.json         # Dependencies
    ├── .env                 # Configuration
    ├── README.md            # Full documentation
    ├── API_QUICK_REFERENCE.md
    └── DEPLOYMENT.md
```

---

## 🎯 Features Summary

### Frontend Features
- ✅ Responsive dashboard with dark/light themes
- ✅ Product management interface
- ✅ Sales entry and history
- ✅ Inventory tracking
- ✅ 6 different chart types
- ✅ LocalStorage data persistence
- ✅ Role-based UI (Admin/Staff)

### Backend Features
- ✅ User authentication & authorization
- ✅ Complete product CRUD operations
- ✅ Sales transaction management
- ✅ Automatic profit/loss calculation
- ✅ Low stock alerts
- ✅ Daily/monthly reports
- ✅ Payment method analytics
- ✅ Comprehensive error handling

### Database Features
- ✅ 3 MongoDB collections (User, Product, Sale)
- ✅ Password hashing with bcrypt
- ✅ Full-text search support
- ✅ Indexed queries for performance
- ✅ Transaction profit calculations
- ✅ Automatic timestamps

---

## 🚀 Quick Start

### Backend Setup (5 minutes)

```bash
# 1. Navigate to server
cd server

# 2. Install dependencies
npm install

# 3. Configure database
cp .env .env.local
# Edit .env with your MongoDB URI

# 4. Start server
npm run dev

# 5. Seed database (optional)
npm run seed
```

**Server runs on:** `http://localhost:5000`

### Frontend Setup

Simply open `login.html` in browser (no build needed!)

**Default test credentials (after seeding):**
- Admin: `admin@shop.com` / `Admin@123`
- Staff: `staff1@shop.com` / `Staff@123`

---

## 🔐 Authentication Flow

```
User
  ↓
[Login/Register] → Frontend
  ↓
POST /api/auth/login → Backend
  ↓
[Verify Credentials] → MongoDB
  ↓
[Generate JWT Token] ← Backend
  ↓
{token: "jwt..."} → Frontend
  ↓
[Store in localStorage]
  ↓
[Include in all requests] Authorization: Bearer <token>
```

---

## 📊 API Endpoints (Complete List)

### Authentication (5 endpoints)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Products (8 endpoints)
- `GET /api/products` - List products (paginated)
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Staff+)
- `PUT /api/products/:id` - Update product (Staff+)
- `DELETE /api/products/:id` - Delete product (Admin)
- `PATCH /api/products/:id/stock` - Update stock (Staff+)
- `GET /api/products/low-stock/all` - Low stock list
- `GET /api/products/categories/list` - Get categories

### Sales (8 endpoints)
- `GET /api/sales` - List sales (paginated)
- `GET /api/sales/:id` - Get sale details
- `POST /api/sales` - Create sale (Staff+)
- `PATCH /api/sales/:id/cancel` - Cancel sale (Staff+)
- `GET /api/sales/report/daily` - Daily report (Admin)
- `GET /api/sales/report/monthly` - Monthly report (Admin)
- `GET /api/sales/report/payment-methods` - Payment summary (Admin)
- `GET /api/sales/report/profit-loss` - Profit/loss summary (Admin)

**Total: 21 RESTful API endpoints**

---

## 💾 Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed with bcrypt),
  role: "admin" | "staff",
  isActive: Boolean,
  shopName: String,
  phone: String,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Product Collection
```javascript
{
  _id: ObjectId,
  name: String,
  category: String,
  brand: String,
  costPrice: Number,
  sellingPrice: Number,
  stock: Number,
  reorderLevel: Number,
  warranty: String,
  supplier: String,
  sku: String (unique, optional),
  description: String,
  status: "active" | "inactive" | "discontinued",
  createdAt: Date,
  updatedAt: Date
}
```

### Sale Collection
```javascript
{
  _id: ObjectId,
  saleNumber: String (unique),
  items: [{
    product: ObjectId (ref: Product),
    productName: String,
    quantity: Number,
    costPrice: Number,
    sellingPrice: Number,
    itemTotal: Number,
    itemCost: Number,
    itemProfit: Number
  }],
  subtotal: Number,
  discount: Number,
  discountPercentage: Number,
  tax: Number,
  taxPercentage: Number,
  total: Number,
  totalCost: Number,
  profit: Number,
  profitPercentage: Number,
  paymentMethod: String,
  customerName: String,
  customerPhone: String,
  soldBy: ObjectId (ref: User),
  notes: String,
  status: "completed" | "pending" | "cancelled" | "returned",
  saleDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔒 Security Features

- ✅ JWT token-based authentication
- ✅ Password hashing with bcrypt (10 salt rounds)
- ✅ Role-based access control (RBAC)
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Input validation on all endpoints
- ✅ SQL injection prevention (MongoDB)
- ✅ HTTPS ready
- ✅ Environment variable management

---

## 🧪 Testing the API

### Using cURL

```bash
# 1. Health check
curl http://localhost:5000/api/health

# 2. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"pass123","confirmPassword":"pass123"}'

# 3. Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass123"}'

# 4. Get products (use token from login)
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/products
```

### Using Postman

1. Create collection "Shop Management API"
2. Add requests for each endpoint
3. Use environment variables for token
4. Test authentication flow

---

## 📈 Key Metrics & Calculations

### Profit/Loss Calculation
```javascript
// For each sale item:
itemProfit = (quantity × sellingPrice) - (quantity × costPrice)

// For entire sale:
totalProfit = sum(itemProfit) - discount + tax

// Profit margin:
profitPercentage = (totalProfit / totalRevenue) × 100
```

### Stock Management
- Automatic deduction on sale
- Restoration on cancellation
- Low stock alerts when stock ≤ reorderLevel

---

## 🛠 Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js v4.18.2 |
| Database | MongoDB, Mongoose v7.5.0 |
| Auth | JWT, bcryptjs v2.4.3 |
| Validation | express-validator v7.0.0 |
| Security | Helmet v7.0.0 |
| Development | Nodemon v3.0.1 |

---

## 📚 Documentation Files

1. **README.md** - Full API documentation (300+ lines)
2. **API_QUICK_REFERENCE.md** - Quick start guide with cURL examples
3. **DEPLOYMENT.md** - Deployment guide for various platforms
4. **This file** - Complete project overview

---

## 🚀 Next Steps

### To Deploy Backend
1. Choose hosting: Heroku, Railway, AWS, Digital Ocean
2. Set up MongoDB Atlas
3. Configure environment variables
4. Deploy using git or Docker
5. See `DEPLOYMENT.md` for detailed steps

### To Connect Frontend
1. Update API base URL in frontend JavaScript
2. Change `API_BASE_URL` constant to deployed backend
3. Test authentication and API calls
4. Deploy frontend to static hosting

### To Extend
- Add email notifications
- Implement inventory auto-ordering
- Add multi-user collaboration
- Create mobile app (using same API)
- Add advanced filtering/search
- Implement SMS alerts

---

## 📞 Support & Resources

### Useful Commands

```bash
# Start server in development
npm run dev

# Start server in production
npm start

# Seed database with sample data
npm run seed

# Check Node version
node --version

# Check npm packages
npm list
```

### Common Issues & Solutions

**MongoDB not connecting?**
- Check MONGODB_URI in .env
- Verify MongoDB is running
- For Atlas, whitelist your IP

**JWT token invalid?**
- Token expired (re-login)
- JWT_SECRET mismatch
- Token format incorrect (should be: `Bearer <token>`)

**CORS error?**
- Update CORS_ORIGIN to match frontend URL
- Ensure protocol (http/https) matches

---

## ✅ Completion Status

- ✅ Frontend Application (100%) - 16 files, 3000+ lines
- ✅ Backend API (100%) - 20+ files, 2000+ lines
- ✅ Database Schema (100%) - 3 models with validations
- ✅ Authentication (100%) - JWT + bcrypt
- ✅ Documentation (100%) - 4 comprehensive guides
- ✅ Error Handling (100%) - Centralized middleware
- ✅ Input Validation (100%) - express-validator
- ✅ Sample Data (100%) - 25+ test records

**Total Lines of Code: ~5000+**
**Total Files: 40+**

---

## 🎉 Ready to Use!

Your complete Shop Management System is ready for:
- ✅ Local development and testing
- ✅ Production deployment
- ✅ Team collaboration
- ✅ Scaling and customization

**Start here:**
1. Run `cd server && npm install && npm run dev`
2. Open `login.html` in browser
3. Use default credentials (after seeding)
4. Explore all features!

---

**Built with ❤️ for efficient shop management**
