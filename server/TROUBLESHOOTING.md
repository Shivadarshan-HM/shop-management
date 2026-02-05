# 🔧 Troubleshooting Guide

## ⚠️ Common Issues & Solutions

### 1. MongoDB Connection Issues

#### Problem: "Cannot connect to MongoDB"

**Solutions:**

a) **Local MongoDB**
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
mongod

# On Windows, start service
net start MongoDB

# On Mac
brew services start mongodb-community
```

b) **MongoDB Atlas (Cloud)**
```bash
# Verify connection string format
mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true

# Check:
- Username and password are URL encoded
- Whitelist your IP in Atlas
- Network access is allowed
```

c) **Environment Variable**
```bash
# Check .env file exists and has MONGODB_URI
cat .env | grep MONGODB_URI

# Should output:
MONGODB_URI=mongodb://localhost:27017/shop_management
```

---

### 2. Server Won't Start

#### Problem: "Server failed to start"

**Solutions:**

a) **Check Node.js Installation**
```bash
node --version    # Should be v14+
npm --version     # Should be v6+
```

b) **Check Dependencies**
```bash
# Reinstall packages
rm -rf node_modules package-lock.json
npm install
```

c) **Port Already in Use**
```bash
# If port 5000 is in use, change in .env
PORT=5001

# On Windows, find what's using port 5000
netstat -ano | findstr :5000

# On Mac/Linux
lsof -i :5000

# Kill process
kill -9 <PID>
```

d) **Check Logs**
```bash
# Clear any previous logs
npm run dev 2>&1 | tee server.log

# Look for specific error messages
```

---

### 3. JWT Authentication Issues

#### Problem: "Invalid token" or "Token expired"

**Solutions:**

a) **Token Expired**
- Re-login to get new token
- Check JWT_EXPIRE in .env (should be "7d" or similar)

b) **Invalid Token Format**
```javascript
// ❌ Wrong
Authorization: eyJhbGciOi...

// ✅ Correct
Authorization: Bearer eyJhbGciOi...
```

c) **JWT_SECRET Mismatch**
```bash
# Check .env has strong JWT_SECRET
echo $JWT_SECRET

# If empty, set it
export JWT_SECRET="your-super-secret-key-min-32-chars"

# Update .env file
JWT_SECRET="your-super-secret-key-min-32-chars"
```

d) **Token Verification Code**
```javascript
// Test in JavaScript console
const token = localStorage.getItem('token');
console.log('Token:', token);

// Send in request
fetch('http://localhost:5000/api/auth/me', {
  headers: { 
    'Authorization': `Bearer ${token}` 
  }
})
.then(r => r.json())
.then(console.log);
```

---

### 4. CORS Errors

#### Problem: "Access to XMLHttpRequest blocked by CORS policy"

**Solutions:**

a) **Update CORS_ORIGIN**
```bash
# In .env file, update CORS_ORIGIN to match frontend URL
CORS_ORIGIN=http://localhost:3000

# Or for multiple origins
CORS_ORIGIN=http://localhost:3000,http://localhost:8080
```

b) **Check Protocol (http vs https)**
```javascript
// ❌ Mismatch
Frontend:  http://localhost:3000
Backend:   https://api.example.com

// ✅ Correct
Frontend:  https://app.example.com
Backend:   https://api.example.com
```

c) **Request Headers**
```javascript
// Ensure credentials header is set if needed
fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  credentials: 'include' // For cookies
})
```

d) **Browser Console**
```javascript
// Check CORS error details
// Usually shows which origin is blocked
// Update CORS_ORIGIN accordingly
```

---

### 5. Product Stock Issues

#### Problem: "Insufficient stock for product"

**Solutions:**

a) **Check Current Stock**
```bash
# Get product details
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:5000/api/products/PRODUCT_ID | jq '.data.stock'
```

b) **Update Stock Manually**
```bash
# Add stock
curl -X PATCH http://localhost:5000/api/products/PRODUCT_ID/stock \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"quantity": 50, "action": "add"}'

# Subtract stock
curl -X PATCH http://localhost:5000/api/products/PRODUCT_ID/stock \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"quantity": 10, "action": "subtract"}'
```

c) **Reseed Database**
```bash
# Reset products with initial stock
npm run seed
```

---

### 6. Database Seeding Issues

#### Problem: "Seeding failed" or "Data not created"

**Solutions:**

a) **Check Database Connection First**
```bash
# Verify MongoDB is connected
npm run dev
# Should show "✓ Connected to MongoDB"
```

b) **Clear Old Data**
```bash
# MongoDB Atlas: Use data explorer to clear collections
# Or reseed (it clears automatically)
npm run seed
```

c) **Check Seed Output**
```bash
# Run with detailed output
npm run seed 2>&1 | tee seed.log

# Should show:
# ✓ Cleared existing data
# ✓ Created 3 users
# ✓ Created 12 products
# ✓ Created 10 sample sales
```

d) **Manual Database Check**
```bash
# Connect to MongoDB
mongo "mongodb://localhost:27017/shop_management"

# Check collections
show collections

# Count documents
db.products.countDocuments()
```

---

### 7. Password Issues

#### Problem: "Invalid email or password" after registration

**Solutions:**

a) **Verify User Exists**
```bash
# Check if user was created
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Response should have token if successful
```

b) **Password Too Short**
```bash
# Minimum 6 characters required
# ❌ 12345
# ✅ password123
```

c) **Password Mismatch**
```bash
# Confirm password must match password during registration
{
  "password": "MyPassword123",
  "confirmPassword": "MyPassword123"  // Must match exactly
}
```

d) **Reset Password**
```bash
# Use change-password endpoint (requires old password)
curl -X PUT http://localhost:5000/api/auth/change-password \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "oldpass",
    "newPassword": "newpass123",
    "confirmPassword": "newpass123"
  }'
```

---

### 8. Validation Errors

#### Problem: "Validation failed" or "Invalid input"

**Solutions:**

a) **Check Error Details**
```javascript
// Errors should list which fields failed
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Invalid email format" },
    { "field": "price", "message": "Must be a positive number" }
  ]
}
```

b) **Common Validations**
```javascript
// Email: Must be valid email format
email: "user@example.com" ✅
email: "invalid.email" ❌

// Price: Must be number > 0
costPrice: 100 ✅
costPrice: "100" ❌ (string)
costPrice: -50 ❌ (negative)

// Phone: Must be 10 digits
phone: "9876543210" ✅
phone: "987654321" ❌ (9 digits)

// Quantity: Must be positive integer
quantity: 5 ✅
quantity: 5.5 ❌ (float)
quantity: -1 ❌ (negative)
```

c) **Fix Request**
```bash
# Example: Create product with wrong data types
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product",
    "category": "Electronics",
    "costPrice": "1000",      # ❌ String
    "sellingPrice": 2000      # ✅ Number
  }'

# Fix: Use numbers
-d '{
  "name": "Product",
  "category": "Electronics",
  "costPrice": 1000,          # ✅ Number
  "sellingPrice": 2000        # ✅ Number
}'
```

---

### 9. API Response Issues

#### Problem: "Error 500" or "Internal Server Error"

**Solutions:**

a) **Check Server Logs**
```bash
# Look at terminal output where npm run dev is running
# Should show error details

# Or save logs
npm run dev > server.log 2>&1 &
tail -f server.log
```

b) **Check Request Format**
```bash
# Ensure Content-Type header
-H "Content-Type: application/json"

# Ensure body is valid JSON
-d '{"key": "value"}'  # Valid
-d '{key: value}'      # Invalid (missing quotes)
```

c) **Check Endpoint**
```bash
# Verify endpoint exists and method is correct
GET  /api/products      ✅
POST /api/products      ✅
PUT  /api/products      ❌ Use POST or PATCH
PATCH /api/products/:id ✅
```

d) **Enable Debug Mode**
```bash
# Set environment variable for debugging
DEBUG=shop-api npm run dev

# Shows detailed request/response logs
```

---

### 10. Frontend-Backend Connection

#### Problem: "Frontend can't reach backend"

**Solutions:**

a) **Check API Base URL**
```javascript
// In frontend JavaScript (usually main.js or utils)
const API_BASE_URL = 'http://localhost:5000/api';

// Should be:
// Local: http://localhost:5000/api
// Production: https://api.yourdomain.com/api
```

b) **Test Connection**
```javascript
// In browser console
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error);

// Should respond with:
// { success: true, message: "Server is running" }
```

c) **Check Firewall**
```bash
# Ensure port 5000 is not blocked
# Windows: Check Windows Firewall
# Mac/Linux: Check sudo iptables or ufw

# Test port accessibility
curl -I http://localhost:5000/api/health
```

d) **HTTPS Requirements**
```bash
# If frontend is HTTPS, backend must be HTTPS too
# Or browser will block mixed content

# Update API_BASE_URL
const API_BASE_URL = 'https://your-api.com/api';
```

---

## 📋 Debugging Checklist

- [ ] MongoDB is running and connected
- [ ] Environment variables (.env) are set
- [ ] Node.js version is 14+
- [ ] All dependencies are installed
- [ ] Port 5000 is not in use
- [ ] CORS_ORIGIN matches frontend URL
- [ ] JWT_SECRET is set
- [ ] Database seeded (optional, for test data)
- [ ] Backend server started without errors
- [ ] Frontend can reach backend health endpoint

---

## 🆘 Still Having Issues?

### Get Help

1. **Check Error Details**
   - Read error message carefully
   - Look at HTTP status code (400, 401, 500, etc.)
   - Check browser console (frontend errors)
   - Check terminal output (backend errors)

2. **Test Individual Components**
   - Test backend alone with cURL
   - Test frontend alone without backend
   - Test database connection separately

3. **Enable Verbose Logging**
   ```bash
   NODE_ENV=development npm run dev
   ```

4. **Review Documentation**
   - API_QUICK_REFERENCE.md - for quick examples
   - README.md - for complete documentation
   - This file - for troubleshooting

5. **Reset Everything**
   ```bash
   # Clear database and reseed
   npm run seed
   
   # Reinstall dependencies
   rm -rf node_modules
   npm install
   
   # Start fresh
   npm run dev
   ```

---

**Still stuck? Check the detailed logs and error messages!** 🔍
