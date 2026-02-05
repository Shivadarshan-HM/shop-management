# API Specifications - Backend Integration Guide

This document outlines the API endpoints needed to migrate from LocalStorage to a backend system.

## Base URL

```
https://api.shopmanagement.com/v1
```

## Authentication

### Login
```
POST /auth/login
Content-Type: application/json

Request:
{
    "username": "admin",
    "password": "admin123"
}

Response: 200 OK
{
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
        "id": 1,
        "username": "admin",
        "name": "Admin User",
        "email": "admin@shop.com"
    }
}

Response: 401 Unauthorized
{
    "error": "Invalid credentials"
}
```

### Logout
```
POST /auth/logout
Authorization: Bearer <token>

Response: 200 OK
{
    "message": "Logged out successfully"
}
```

---

## Product Management Endpoints

### Get All Products
```
GET /products
Authorization: Bearer <token>

Query Parameters:
- page: 1
- limit: 50
- category: "Electronics" (optional)
- search: "Samsung" (optional)

Response: 200 OK
{
    "data": [
        {
            "id": 1,
            "name": "Samsung TV",
            "category": "Electronics",
            "brand": "Samsung",
            "costPrice": 25000,
            "sellingPrice": 35000,
            "stock": 15,
            "supplier": "Tech Distributor",
            "warranty": "2 Years",
            "image": "url-to-image",
            "dateAdded": "2024-01-15T10:30:00Z"
        }
    ],
    "pagination": {
        "total": 100,
        "page": 1,
        "limit": 50,
        "pages": 2
    }
}
```

### Get Single Product
```
GET /products/:id
Authorization: Bearer <token>

Response: 200 OK
{
    "data": {
        "id": 1,
        "name": "Samsung TV",
        ...
    }
}

Response: 404 Not Found
{
    "error": "Product not found"
}
```

### Create Product
```
POST /products
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
    "name": "Samsung TV",
    "category": "Electronics",
    "brand": "Samsung",
    "costPrice": 25000,
    "sellingPrice": 35000,
    "stock": 15,
    "supplier": "Tech Distributor",
    "warranty": "2 Years",
    "image": "file-upload" (optional)
}

Response: 201 Created
{
    "data": {
        "id": 1,
        "name": "Samsung TV",
        ...
    }
}

Response: 400 Bad Request
{
    "errors": {
        "name": "Name is required",
        "sellingPrice": "Must be greater than cost price"
    }
}
```

### Update Product
```
PUT /products/:id
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
    "name": "Samsung 55\" TV",
    "stock": 20,
    ...
}

Response: 200 OK
{
    "data": {
        "id": 1,
        "name": "Samsung 55\" TV",
        ...
    }
}
```

### Delete Product
```
DELETE /products/:id
Authorization: Bearer <token>

Response: 204 No Content

Response: 404 Not Found
{
    "error": "Product not found"
}
```

### Get Low Stock Products
```
GET /products/stock/low
Authorization: Bearer <token>

Query Parameters:
- threshold: 5 (default)

Response: 200 OK
{
    "data": [
        {
            "id": 2,
            "name": "LG Refrigerator",
            "stock": 3,
            "threshold": 5
        }
    ]
}
```

---

## Sales Management Endpoints

### Get All Sales
```
GET /sales
Authorization: Bearer <token>

Query Parameters:
- page: 1
- limit: 50
- startDate: "2024-01-01"
- endDate: "2024-01-31"
- status: "completed"

Response: 200 OK
{
    "data": [
        {
            "id": 1,
            "invoiceNo": "INV-001",
            "date": "2024-01-15T10:30:00Z",
            "items": [
                {
                    "productId": 1,
                    "quantity": 1,
                    "price": 35000
                }
            ],
            "subtotal": 35000,
            "tax": 3500,
            "discount": 0,
            "total": 38500,
            "status": "completed"
        }
    ],
    "pagination": {...}
}
```

### Get Single Sale
```
GET /sales/:id
Authorization: Bearer <token>

Response: 200 OK
{
    "data": {
        "id": 1,
        "invoiceNo": "INV-001",
        ...
    }
}
```

### Create Sale
```
POST /sales
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
    "items": [
        {
            "productId": 1,
            "quantity": 1
        }
    ],
    "tax": 3500,
    "discount": 0
}

Response: 201 Created
{
    "data": {
        "id": 1,
        "invoiceNo": "INV-001",
        "total": 38500,
        ...
    }
}

Response: 400 Bad Request
{
    "error": "Insufficient stock for product",
    "productId": 1
}
```

### Update Sale
```
PUT /sales/:id
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
    "status": "cancelled",
    "tax": 3000
}

Response: 200 OK
{
    "data": {...}
}
```

### Delete Sale
```
DELETE /sales/:id
Authorization: Bearer <token>

Response: 204 No Content
```

### Get Today's Sales
```
GET /sales/summary/today
Authorization: Bearer <token>

Response: 200 OK
{
    "data": {
        "totalSales": 5,
        "totalAmount": 192500,
        "totalTax": 19250,
        "totalDiscount": 3000
    }
}
```

### Get Monthly Sales
```
GET /sales/summary/month
Authorization: Bearer <token>

Query Parameters:
- month: 1 (January)
- year: 2024

Response: 200 OK
{
    "data": {
        "totalSales": 45,
        "totalAmount": 1250000,
        ...
    }
}
```

### Generate Invoice PDF
```
GET /sales/:id/invoice/pdf
Authorization: Bearer <token>

Response: 200 OK
Content-Type: application/pdf
Binary PDF data
```

---

## Inventory Management Endpoints

### Get Inventory Movements
```
GET /inventory/movements
Authorization: Bearer <token>

Query Parameters:
- productId: 1 (optional)
- type: "stock_in" (optional: stock_in, stock_out)
- startDate: "2024-01-01"
- endDate: "2024-01-31"

Response: 200 OK
{
    "data": [
        {
            "id": 1,
            "productId": 1,
            "type": "stock_in",
            "quantity": 50,
            "date": "2024-01-10T08:00:00Z",
            "notes": "Initial stock received"
        }
    ]
}
```

### Record Stock In
```
POST /inventory/stock-in
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
    "productId": 1,
    "quantity": 50,
    "notes": "Stock received from supplier"
}

Response: 201 Created
{
    "data": {
        "id": 1,
        "movementId": 10,
        "newStock": 65
    }
}
```

### Record Stock Out
```
POST /inventory/stock-out
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
    "productId": 1,
    "quantity": 5,
    "notes": "Damaged during transport"
}

Response: 201 Created
{
    "data": {
        "id": 2,
        "movementId": 11,
        "newStock": 60
    }
}

Response: 400 Bad Request
{
    "error": "Insufficient stock",
    "available": 3,
    "requested": 5
}
```

### Get Inventory Summary
```
GET /inventory/summary
Authorization: Bearer <token>

Response: 200 OK
{
    "data": {
        "totalProducts": 6,
        "totalValue": 150000,
        "lowStockCount": 2,
        "highStockCount": 3,
        "mediumStockCount": 1
    }
}
```

---

## Reports & Analytics Endpoints

### Get Profit & Loss Report
```
GET /reports/profit-loss
Authorization: Bearer <token>

Query Parameters:
- startDate: "2024-01-01" (required)
- endDate: "2024-01-31" (required)
- groupBy: "daily" (optional: daily, weekly, monthly)

Response: 200 OK
{
    "data": {
        "period": "2024-01-01 to 2024-01-31",
        "totalSales": 1250000,
        "totalCost": 750000,
        "totalProfit": 500000,
        "totalLoss": 0,
        "profitMargin": 40.0,
        "breakdown": [
            {
                "date": "2024-01-15",
                "sales": 50000,
                "profit": 20000,
                "loss": 0
            }
        ]
    }
}
```

### Get Sales Report
```
GET /reports/sales
Authorization: Bearer <token>

Query Parameters:
- startDate: "2024-01-01"
- endDate: "2024-01-31"
- groupBy: "daily"
- category: "Electronics" (optional)

Response: 200 OK
{
    "data": {
        "period": "2024-01-01 to 2024-01-31",
        "totalTransactions": 45,
        "totalAmount": 1250000,
        "totalTax": 125000,
        "totalDiscount": 50000,
        "averageTransactionValue": 27777.78,
        "breakdown": [...]
    }
}
```

### Get Category-wise Sales
```
GET /reports/category-sales
Authorization: Bearer <token>

Query Parameters:
- startDate: "2024-01-01"
- endDate: "2024-01-31"

Response: 200 OK
{
    "data": {
        "Electronics": 500000,
        "Home Appliances": 400000,
        "Furniture": 350000
    }
}
```

### Get Best Selling Products
```
GET /reports/best-selling
Authorization: Bearer <token>

Query Parameters:
- limit: 10
- period: "month" (day, week, month, year)

Response: 200 OK
{
    "data": [
        {
            "productId": 1,
            "name": "Samsung TV",
            "unitsSold": 15,
            "revenue": 525000,
            "profit": 150000
        }
    ]
}
```

### Get Dashboard Summary
```
GET /dashboard/summary
Authorization: Bearer <token>

Response: 200 OK
{
    "data": {
        "todaySales": 125000,
        "monthSales": 1250000,
        "totalProfit": 500000,
        "totalProducts": 6,
        "lowStockAlerts": 2,
        "bestSellingItems": [...],
        "revenueByCategory": {...}
    }
}
```

### Export Report
```
GET /reports/export
Authorization: Bearer <token>

Query Parameters:
- format: "pdf" (or csv, xlsx, json)
- reportType: "sales" (sales, profit-loss, inventory)
- startDate: "2024-01-01"
- endDate: "2024-01-31"

Response: 200 OK
Content-Type: application/pdf (or text/csv, application/vnd.ms-excel, application/json)
Binary data
```

---

## User Management Endpoints

### Get Current User
```
GET /users/me
Authorization: Bearer <token>

Response: 200 OK
{
    "data": {
        "id": 1,
        "username": "admin",
        "name": "Admin User",
        "email": "admin@shop.com",
        "role": "admin"
    }
}
```

### Update User Profile
```
PUT /users/me
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
    "name": "Admin User",
    "email": "admin@shop.com"
}

Response: 200 OK
{
    "data": {...}
}
```

### Change Password
```
POST /users/change-password
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
    "oldPassword": "admin123",
    "newPassword": "newpassword123"
}

Response: 200 OK
{
    "message": "Password changed successfully"
}

Response: 401 Unauthorized
{
    "error": "Current password is incorrect"
}
```

### Get All Users (Admin only)
```
GET /users
Authorization: Bearer <token>

Response: 200 OK
{
    "data": [
        {
            "id": 1,
            "username": "admin",
            "name": "Admin User",
            "role": "admin"
        }
    ]
}

Response: 403 Forbidden
{
    "error": "Insufficient permissions"
}
```

### Create User (Admin only)
```
POST /users
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
    "username": "shopowner",
    "password": "temppass123",
    "name": "Shop Owner",
    "email": "owner@shop.com",
    "role": "manager"
}

Response: 201 Created
{
    "data": {
        "id": 2,
        "username": "shopowner",
        "name": "Shop Owner"
    }
}
```

---

## Error Handling

### Standard Error Response
```json
{
    "error": "Error message",
    "status": 400,
    "timestamp": "2024-01-15T10:30:00Z"
}
```

### Validation Error Response
```json
{
    "error": "Validation failed",
    "status": 422,
    "errors": {
        "name": ["Name is required"],
        "email": ["Email format is invalid"],
        "stock": ["Stock must be a positive number"]
    }
}
```

### Common Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Missing or invalid authentication |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 422 | Unprocessable Entity | Validation errors |
| 500 | Internal Server Error | Server error |

---

## Rate Limiting

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1705315800
```

Rate limits: 1000 requests per hour per user

---

## Pagination

All list endpoints support pagination:

```
Query Parameters:
- page: 1
- limit: 50

Response includes:
{
    "pagination": {
        "total": 145,
        "page": 1,
        "limit": 50,
        "pages": 3,
        "hasNext": true,
        "hasPrev": false
    }
}
```

---

## Filtering & Sorting

```
GET /products?sort=-dateAdded&category=Electronics&stock[gte]=5

Sorting: sort parameter
- Ascending: fieldName
- Descending: -fieldName

Filtering: field=value or field[operator]=value
- Operators: eq, ne, gt, gte, lt, lte, in, nin, regex
```

---

## Data Validation Rules

### Product Creation
- name: required, min 3, max 255
- category: required, enum
- brand: required, min 2, max 100
- costPrice: required, number, > 0
- sellingPrice: required, number, >= costPrice
- stock: required, integer, >= 0
- supplier: optional, max 200
- warranty: optional, max 100

### Sale Creation
- items: required, array, min 1 item
- items.productId: required, positive integer
- items.quantity: required, positive integer, <= available stock
- tax: optional, number, >= 0
- discount: optional, number, >= 0

### User Creation
- username: required, unique, alphanumeric, 3-20
- password: required, min 6
- name: required, 3-100
- email: required, valid email format
- role: required, enum: admin, manager, staff

---

## Caching Strategy

```
GET /products
Cache-Control: max-age=300
ETag: "W/\"abc123\""

If-None-Match: "W/\"abc123\""
Response: 304 Not Modified
```

---

## Webhook Events (Optional)

```
POST {webhook_url}

Events:
- product.created
- product.updated
- product.deleted
- sale.completed
- sale.cancelled
- inventory.updated
- report.generated

Payload:
{
    "event": "product.created",
    "data": {...},
    "timestamp": "2024-01-15T10:30:00Z",
    "signature": "sha256=..."
}
```

---

## Migration Checklist

- [ ] Design database schema
- [ ] Implement authentication (JWT)
- [ ] Create endpoints for products
- [ ] Create endpoints for sales
- [ ] Create endpoints for inventory
- [ ] Create endpoints for reports
- [ ] Add data validation
- [ ] Add error handling
- [ ] Implement pagination
- [ ] Add rate limiting
- [ ] Write API documentation
- [ ] Deploy to staging
- [ ] Update frontend to use API
- [ ] Test all functionality
- [ ] Deploy to production
- [ ] Monitor performance

---

**API Version:** 1.0.0  
**Status:** Specification  
**Last Updated:** February 2026
