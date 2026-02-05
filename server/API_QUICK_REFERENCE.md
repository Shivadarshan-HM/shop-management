# API Quick Reference

## 🚀 Quick Start

```bash
# 1. Install dependencies
cd server
npm install

# 2. Configure .env (update MONGODB_URI with your DB)
cp .env .env.local

# 3. Seed database (optional)
npm run seed

# 4. Start server
npm run dev
```

Server runs on: `http://localhost:5000`

---

## 📌 Quick API Calls (using cURL)

### 1. Register User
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
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Response includes `token` - save this!

### 3. Get All Products (Protected)
```bash
curl -X GET http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 4. Create Product (Staff+)
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Laptop",
    "category": "Electronics",
    "brand": "TechBrand",
    "costPrice": 50000,
    "sellingPrice": 65000,
    "stock": 10,
    "warranty": "2 Years",
    "supplier": "Tech Suppliers"
  }'
```

### 5. Create Sale (Staff+)
```bash
curl -X POST http://localhost:5000/api/sales \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "items": [
      {
        "productId": "PRODUCT_ID_FROM_STEP_4",
        "quantity": 2
      }
    ],
    "paymentMethod": "cash"
  }'
```

### 6. Get Daily Report (Admin only)
```bash
curl -X GET "http://localhost:5000/api/sales/report/daily?date=2024-01-15" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

---

## 🔑 Key Endpoints Summary

| Method | Endpoint | Auth | Role | Purpose |
|--------|----------|------|------|---------|
| POST | /auth/register | ✗ | - | Register new user |
| POST | /auth/login | ✗ | - | Login user |
| GET | /auth/me | ✓ | Any | Get current user |
| GET | /products | ✓ | Any | List products |
| POST | /products | ✓ | Staff+ | Create product |
| PUT | /products/:id | ✓ | Staff+ | Update product |
| DELETE | /products/:id | ✓ | Admin | Delete product |
| GET | /sales | ✓ | Any | List sales |
| POST | /sales | ✓ | Staff+ | Create sale |
| GET | /sales/report/daily | ✓ | Admin | Daily report |
| GET | /sales/report/monthly | ✓ | Admin | Monthly report |

---

## 💡 Testing Sequence

### Step 1: Check Server Health
```bash
curl http://localhost:5000/api/health
```

### Step 2: Register User
Use cURL command #1 above, save the returned token.

### Step 3: Login (Get Token)
```bash
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}' \
  | jq -r '.token')
```

### Step 4: Test Protected Route
```bash
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/auth/me
```

### Step 5: Create Product
Get token first, then create product using cURL command #4.

### Step 6: Create Sale
Get product ID from step 5, then create sale using cURL command #5.

---

## 🎯 Default Test Credentials (after seeding)

```
Admin User:
  Email: admin@shop.com
  Password: Admin@123

Staff User:
  Email: staff1@shop.com
  Password: Staff@123
```

---

## 📝 Request/Response Format

### Request Headers (Protected Routes)
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* actual data */ },
  "pagination": { /* if applicable */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ /* detailed errors if validation */ ]
}
```

---

## 🔗 Connect Frontend

In your frontend application, use base URL:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';

// Example: Login
fetch(`${API_BASE_URL}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
})
.then(res => res.json())
.then(data => {
  localStorage.setItem('token', data.token);
  // Redirect to dashboard
});
```

---

## 🐛 Troubleshooting

### "Cannot connect to MongoDB"
- Verify MongoDB is running: `mongod` (for local)
- Or check MongoDB Atlas connection string in .env
- Check firewall/network permissions

### "Invalid token" error
- Token may have expired (re-login)
- Make sure token is in correct format: `Bearer <token>`
- Verify token wasn't modified

### "Access denied" error
- User may not have required role (staff/admin)
- Check which endpoints require specific roles

### "Product not found" on sale creation
- Verify product ID is correct
- Product may be deleted
- Check if product has sufficient stock

---

## 📚 Additional Resources

- Full API documentation: See `README.md`
- Database models: See `models/` folder
- Example requests: See Postman collection (if available)

---

## ✅ Common Tasks

### Manually Check User Role
```bash
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:5000/api/auth/me | jq '.data.role'
```

### Get All Products Paginated
```bash
curl "http://localhost:5000/api/products?page=1&limit=10&category=Electronics" \
  -H "Authorization: Bearer TOKEN"
```

### Export Sale Report
```bash
curl "http://localhost:5000/api/sales/report/monthly?year=2024&month=1" \
  -H "Authorization: Bearer TOKEN" | jq '.' > report.json
```

### Low Stock Alert
```bash
curl http://localhost:5000/api/products/low-stock/all \
  -H "Authorization: Bearer TOKEN"
```

---

Happy Coding! 🚀
