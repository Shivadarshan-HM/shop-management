# 🚀 Installation & Setup Guide

## 📋 Prerequisites

Before starting, ensure you have:

- **Node.js** v14+ ([Download](https://nodejs.org/))
- **npm** v6+ (comes with Node.js)
- **MongoDB** (local or MongoDB Atlas account)
- **Git** (optional, for version control)
- **Text Editor** (VS Code recommended)

### Verify Installation

```bash
# Check Node.js
node --version
# Output should be v14.0.0 or higher

# Check npm
npm --version
# Output should be v6.0.0 or higher
```

---

## 🗂️ Project Structure

```
Shop managment/
├── login.html              # Frontend login page
├── dashboard.html          # Frontend dashboard
├── index.html              # Frontend home
├── css/                    # Frontend styles
├── js/                     # Frontend scripts
├── docs/                   # Documentation
└── server/                 # Backend Node.js API
    ├── models/             # MongoDB schemas
    ├── controllers/        # Business logic
    ├── routes/             # API routes
    ├── middleware/         # Custom middleware
    ├── config/             # Configuration
    ├── utils/              # Helper functions
    ├── server.js           # Main server file
    ├── package.json        # Dependencies
    ├── .env                # Environment config
    └── README.md           # API documentation
```

---

## 📥 Installation Steps

### Step 1: Navigate to Server Directory

```bash
cd "d:\Shop managment\server"
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages:
- express (web framework)
- mongoose (MongoDB driver)
- jsonwebtoken (JWT authentication)
- bcryptjs (password hashing)
- cors (cross-origin requests)
- helmet (security headers)
- express-validator (input validation)

**Installation should take 2-5 minutes depending on internet speed.**

---

## ⚙️ Configuration

### Step 1: Create .env File

If `.env` doesn't exist, copy the template:

```bash
# Windows
copy .env .env

# Mac/Linux
cp .env .env
```

### Step 2: Configure Environment Variables

Edit `.env` with your settings:

```bash
# Server
PORT=5000
NODE_ENV=development

# Database - Choose ONE option:

# Option A: MongoDB Atlas (Cloud) - RECOMMENDED
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/shop_management?retryWrites=true&w=majority

# Option B: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/shop_management

# JWT
JWT_SECRET=your-super-secret-key-change-in-production-min-32-chars
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:3000

# Admin (for seeding)
ADMIN_EMAIL=admin@shop.com
ADMIN_PASSWORD=Admin@123
```

#### Setting Up MongoDB

**Option A: MongoDB Atlas (Recommended)**

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create free account
3. Create new cluster
4. Go to "Database Access" → Create user with password
5. Go to "Network Access" → Allow access from anywhere (0.0.0.0/0) for development
6. Click "Connect" → Copy connection string
7. Replace `<username>`, `<password>`, `<clustername>` in URL
8. Update `MONGODB_URI` in `.env`

**Option B: Local MongoDB**

Windows:
```bash
# Download from https://www.mongodb.com/try/download/community
# Run installer and follow steps
# MongoDB starts as service

# Verify it's running
mongo --version
```

Mac:
```bash
# Install with Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify it's running
mongo --version
```

---

## 🏃 Running the Server

### Development Mode (Auto-reload)

```bash
npm run dev
```

Expected output:
```
✓ Connected to MongoDB
✅ Shop Management API Server Running
📍 Port: 5000
🌍 Environment: development
📋 Base URL: http://localhost:5000

Available endpoints:
  GET    /api/health
  POST   /api/auth/register
  POST   /api/auth/login
  GET    /api/products
  ...
```

### Production Mode

```bash
npm start
```

### Stop Server

Press `Ctrl+C` in terminal

---

## 🌱 Database Seeding (Optional)

Populate database with sample data for testing:

```bash
npm run seed
```

This creates:
- 3 test users (1 admin, 2 staff)
- 12 sample products
- 10 sample sales transactions

**Default Credentials (after seeding):**
```
Admin:
  Email: admin@shop.com
  Password: Admin@123

Staff:
  Email: staff1@shop.com
  Password: Staff@123
```

---

## 🧪 Testing the Installation

### Test 1: Health Check

```bash
# In terminal
curl http://localhost:5000/api/health

# Expected response
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Test 2: Create User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123",
    "phone": "9876543210"
  }'

# Expected response
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "staff"
  }
}
```

### Test 3: Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'

# Save token from response
TOKEN="eyJhbGciOiJIUzI1NiIs..."
```

### Test 4: Use Token

```bash
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/auth/me

# Expected: User details returned
```

---

## 🌐 Frontend Setup

The frontend doesn't need setup! Just open the HTML files:

1. **Windows Explorer:**
   - Navigate to `d:\Shop managment\`
   - Double-click `login.html`
   - Browser opens automatically

2. **Terminal:**
   ```bash
   # Windows
   start login.html
   
   # Mac
   open login.html
   
   # Linux
   xdg-open login.html
   ```

3. **VS Code:**
   - Right-click `login.html`
   - Select "Open with Live Server"

**Note:** Frontend uses localhost:5000 by default for API calls

---

## ✅ Verification Checklist

- [ ] Node.js installed (node --version)
- [ ] npm installed (npm --version)
- [ ] Navigated to server directory
- [ ] npm install completed successfully
- [ ] .env file configured with MongoDB URI
- [ ] MongoDB is running (local or Atlas access working)
- [ ] `npm run dev` starts without errors
- [ ] Health check endpoint responds
- [ ] Can register new user
- [ ] Can login and get token

---

## 🆘 Common Installation Issues

### Issue: "npm: command not found"

**Solution:** Node.js not installed
```bash
# Download and install Node.js from https://nodejs.org/
node --version  # Verify installation
```

### Issue: "Port 5000 is already in use"

**Solution:** Change port in .env
```bash
# .env
PORT=5001  # Changed from 5000
```

### Issue: "Cannot connect to MongoDB"

**Solution:** Check connection string
```bash
# Verify MONGODB_URI in .env
# For Atlas: Check username/password/IP whitelist
# For local: Check MongoDB is running

# Test connection
mongosh "your-mongodb-uri"
```

### Issue: "npm install takes too long"

**Solution:** Clear cache and retry
```bash
npm cache clean --force
npm install
```

### Issue: "Module not found" errors

**Solution:** Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Next Steps

After successful installation:

1. **Read Documentation**
   - Read `README.md` for API details
   - Check `API_QUICK_REFERENCE.md` for examples

2. **Test Endpoints**
   - Use curl or Postman to test
   - Follow examples in API documentation

3. **Connect Frontend**
   - Open `login.html` in browser
   - Use test credentials from seeding
   - Explore dashboard

4. **Deploy (Optional)**
   - Follow `DEPLOYMENT.md` guide
   - Choose Heroku, Railway, or AWS

---

## 🔗 Useful Links

- Node.js: https://nodejs.org/
- MongoDB Atlas: https://mongodb.com/cloud/atlas
- Express.js: https://expressjs.com/
- Mongoose: https://mongoosejs.com/
- JWT: https://jwt.io/
- Postman: https://www.postman.com/

---

## 💬 Need Help?

1. Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for common issues
2. Review [README.md](./README.md) for API details
3. Check error messages in terminal output
4. Test components individually

---

## ✨ Success!

Once you see the startup message, your Shop Management System backend is ready! 🎉

**Next:** Open `login.html` in browser and start using the system.
