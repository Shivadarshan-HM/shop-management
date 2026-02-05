# Technical Documentation - Shop Management System

## Architecture Overview

The Shop Management System is built using a modular architecture with clear separation of concerns:

```
Application Layer (UI)
        ↓
Business Logic Layer (main.js)
        ↓
Data Layer (data.js)
        ↓
Storage Layer (LocalStorage)
```

## File Structure

```
Shop Management/
├── index.html                 # Redirect to login
├── login.html                # Authentication page
├── dashboard.html            # Main application (all pages integrated)
├── README.md                 # Complete documentation
├── QUICK_START.md           # Quick start guide
├── css/
│   └── style.css            # All styling (2000+ lines)
└── js/
    ├── data.js              # Data management module (600+ lines)
    ├── charts.js            # Chart.js integration (300+ lines)
    └── main.js              # Application logic (1000+ lines)
```

## Modules Documentation

### 1. data.js - DataManager Class

**Purpose:** Manages all data operations with LocalStorage

**Key Features:**
- LocalStorage wrapper with error handling
- CRUD operations for products, sales, inventory
- Complex queries (reports, analytics)
- Sample data initialization

**Main Methods:**

#### Product Management
```javascript
getProducts()              // Get all products
getProduct(id)             // Get single product
addProduct(product)        // Add new product
updateProduct(id, data)    // Update product
deleteProduct(id)          // Delete product
getProductsByCategory()    // Filter by category
getLowStockProducts()      // Stock < threshold
calculateProfit()          // Profit per unit
calculateLoss()           // Loss per unit
```

#### Sales Management
```javascript
getSales()                // Get all sales
getSale(id)               // Get single sale
addSale(sale)             // Record new sale
updateSale(id, data)      // Update sale
deleteSale(id)            // Delete sale
getTotalSales()           // Sum sales amount
getTotalProfit()          // Calculate profit
getSalesByDateRange()     // Filter by dates
getTodaysSales()          // Get today's sales
getMonthSales()           // Get month sales
getBestSellingProducts()  // Top products
```

#### Inventory Management
```javascript
getInventoryMovements()   // Get all movements
addInventoryMovement()    // Record movement
getProductInventoryMovements()  // Filter by product
getStockInMovements()     // Get stock in
getStockOutMovements()    // Get stock out
getTotalStockIn()         // Sum stock in
getTotalStockOut()        // Sum stock out
```

#### Reports & Analytics
```javascript
getDashboardSummary()     // Quick stats
getSalesReport()          // Sales metrics
getProfitLossReport()     // P&L calculation
getCategoryWiseSales()    // Category breakdown
getDailySalesData()       // For charts
generateInvoiceNumber()   // Auto-generate
```

**Data Storage Format:**

```javascript
// Product
{
    id: 1,
    name: "Samsung TV",
    category: "Electronics",
    brand: "Samsung",
    costPrice: 25000,
    sellingPrice: 35000,
    stock: 15,
    supplier: "Tech Distributor",
    warranty: "2 Years",
    image: null,
    dateAdded: "2024-01-15T10:30:00Z",
    expiryDate: null
}

// Sale
{
    id: 1,
    invoiceNo: "INV-001",
    date: "2024-01-15T10:30:00Z",
    items: [
        { productId: 1, quantity: 1, price: 35000 },
        { productId: 4, quantity: 2, price: 12000 }
    ],
    subtotal: 59000,
    tax: 5900,
    discount: 2000,
    total: 62900,
    status: "completed"
}

// Inventory Movement
{
    id: 1,
    productId: 1,
    type: "stock_in",        // or "stock_out"
    quantity: 10,
    date: "2024-01-10T08:00:00Z",
    notes: "Initial stock received"
}
```

### 2. charts.js - ChartManager Class

**Purpose:** Manages Chart.js visualization

**Key Features:**
- Dynamic chart creation
- Chart destruction and update
- Auto Chart.js library loading
- Multiple chart types (line, bar, doughnut)

**Chart Types:**

1. **Sales Chart** (Line Chart)
   - Daily sales trend
   - 7-day rolling window
   - Shows sales progression

2. **Revenue Chart** (Doughnut)
   - Category distribution
   - Revenue breakdown
   - Visual percentage

3. **Category Profit** (Bar Chart)
   - Horizontal bars
   - Profit by category
   - Potential profit calculation

4. **Stock Chart** (Doughnut)
   - Low/Medium/High stock distribution
   - Stock status overview

5. **Monthly P&L** (Bar Chart)
   - 6-month profit trend
   - Monthly comparison
   - Vertical bars

6. **Best Selling** (Bar Chart)
   - Top 5 products
   - Units sold
   - Horizontal display

**Chart Configuration:**

```javascript
// Chart.js default config
responsive: true
maintainAspectRatio: false
gridColor: rgba(42, 42, 42, 0.3)
textColor: #b0b0b0
borderColor: #00c896
backgroundColor: rgba(0, 200, 150, 0.1)
```

**Methods:**

```javascript
createSalesChart()        // Daily sales line chart
createRevenueChart()      // Category revenue doughnut
createCategoryProfitChart()  // Category profit bar
createStockChart()        // Stock status doughnut
createMonthlyPLChart()   // Monthly trend bar
createBestSellingChart() // Top products bar
destroyAll()             // Clear all charts
```

### 3. main.js - ShopManager Class & Functions

**Purpose:** Application logic, UI interactions, page navigation

**ShopManager Class:**

```javascript
class ShopManager {
    init()                // Initialize app
    setupEventListeners() // Setup global listeners
    checkAuth()           // Verify login
    toggleSidebar()       // Collapse/expand
    navigateTo(page)      // Switch pages
    showModal(id)         // Show modal dialog
    closeModal(id)        // Close modal
    showMessage()         // Toast notifications
    toggleTheme()         // Dark/light mode
    logout()              // Sign out
    
    // Static utilities
    formatCurrency()      // Format as ₹
    formatDate()          // Format as date
    formatDateTime()      // Format as datetime
}
```

**Page Functions:**

Each page has initialization function called when navigating:

```javascript
initDashboard()    // Load stats, charts
initProducts()     // Load product list, form
initSales()        // Load sales form, history
initInventory()    // Load inventory form, movements
initReports()      // Load reports, charts
initSettings()     // Load user settings
```

**Key Functions:**

```javascript
// Product Management
loadProductsList()
editProduct(id)
deleteProduct(id)
setupProductFormListeners()

// Sales Management
setupBillForm()
addBillItem(product)
removeBillItem(productId)
clearBillItems()
calculateBillTotals()
loadSalesList()
viewSale(id)
deleteSale(id)

// Inventory
setupInventoryForm()
loadInventoryList()

// Reports
generateTodaysReport()
generateWeekReport()
generateMonthReport()
generateYearReport()
showPLReport()

// Settings
loadUserSettings()
downloadData()
```

## Data Flow

### Adding a Product

```
User fills form → validateForm() → addProduct(data) → 
dataManager.addProduct() → localStorage.setItem() → 
loadProductsList() → updateUI()
```

### Creating a Sale

```
User selects products → addBillItem() → 
calculateBillTotals() → submitForm() → 
dataManager.addSale() → generateInvoiceNo() → 
localStorage.setItem() → loadSalesList()
```

### Viewing Reports

```
User clicks period → generateReport() → 
getProfitLossReport() → calculate totals → 
updateCards() → createCharts() → renderUI()
```

## LocalStorage Schema

**Storage Key Prefix:** `shop_mgmt_`

**Keys Stored:**

```
shop_mgmt_products            // Array of products
shop_mgmt_sales              // Array of sales
shop_mgmt_inventoryMovements // Array of movements
shop_mgmt_users              // Array of users
shop_mgmt_currentUser        // Current logged in user
shop_mgmt_initialized        // Flag for first run
```

**Storage Limits:**
- ~5-10 MB per origin (browser dependent)
- Cleared when browsing data cleared
- Persists across sessions normally

## Calculations & Logic

### Profit Calculation
```
Profit = Selling Price - Cost Price
Total Profit = Sum of (Profit × Quantity Sold)
```

### Loss Calculation
```
Loss = Cost Price - Selling Price (if positive)
Total Loss = Sum of losses on products
```

### Profit Margin
```
Profit Margin = (Total Profit / Total Sales) × 100
```

### Invoice Total
```
Total = Subtotal + Tax - Discount
Where Subtotal = Sum of (Price × Quantity) for all items
```

### Best Selling Calculation
```
Count quantity sold per product
Sort by quantity descending
Return top N products
```

## Authentication System

**Login Flow:**
1. User enters credentials
2. Check against users array
3. If match: set currentUser in localStorage, redirect to dashboard
4. If no match: show error, stay on login

**Protected Pages:**
- Check currentUser on every page load
- If null: redirect to login.html

**Users Data:**
```javascript
{
    username: "admin",
    password: "admin123",
    name: "Admin User",
    email: "admin@shop.com"
}
```

## API-Ready Design

The system is designed to easily migrate to a backend API:

### Current Method (LocalStorage)
```javascript
dataManager.get('products')  // Read from localStorage
dataManager.set('products', data)  // Write to localStorage
```

### Backend Method (Drop-in replacement)
```javascript
async getProducts() {
    const response = await fetch('/api/products');
    return response.json();
}

async addProduct(product) {
    const response = await fetch('/api/products', {
        method: 'POST',
        body: JSON.stringify(product)
    });
    return response.json();
}
```

## CSS Architecture

**File:** `style.css` (~2000 lines)

**Sections:**
1. CSS Variables (color theme)
2. Reset & Base styles
3. Login page styles
4. Main layout (sidebar, header)
5. Card components
6. Tables & forms
7. Charts container
8. Buttons & badges
9. Modals
10. Responsive media queries
11. Light mode support
12. Utilities

**CSS Variables:**
```css
--primary-color: #00c896
--primary-dark: #00a076
--dark-bg: #1f1f1f
--darker-bg: #040404
--text-light: #ffffff
--text-secondary: #b0b0b0
--border-color: #2a2a2a
--card-bg: #2a2a2a
```

**Responsive Breakpoints:**
```css
Desktop: 1024px and above
Tablet: 768px to 1024px
Mobile: 320px to 768px
```

## Performance Optimization

1. **LocalStorage Caching**
   - Single query per data type
   - No unnecessary re-renders

2. **Chart Destruction**
   - Destroy old charts before creating new ones
   - Prevents memory leaks

3. **DOM Manipulation**
   - Batch DOM updates
   - Use innerHTML for lists (faster than appendChild)

4. **Event Delegation**
   - Single listener for multiple items
   - Not applicable here, but considered

5. **CSS Performance**
   - Minimal animations
   - Hardware-accelerated transforms
   - No expensive calculations

## Browser APIs Used

1. **LocalStorage API**
   - localStorage.setItem()
   - localStorage.getItem()
   - localStorage.removeItem()

2. **DOM API**
   - document.querySelector()
   - document.getElementById()
   - addEventListener()

3. **Date API**
   - new Date()
   - toLocaleDateString()

4. **JSON API**
   - JSON.stringify()
   - JSON.parse()

5. **Fetch API** (for Chart.js CDN)
   - Dynamic script loading

## Error Handling

**Form Validation:**
```javascript
// HTML5 validation
required attribute
type="number" with step
type="email" etc.

// JavaScript validation
if (!username) alert('Required');
if (password.length < 6) alert('Invalid');
```

**Data Validation:**
```javascript
// Type checking
typeof value === 'number'
Array.isArray(value)
value && typeof value === 'object'
```

**Error Messages:**
- User-friendly alerts
- Console logging for debugging
- Try-catch blocks for storage operations

## Extending the System

### Adding New Chart Type

```javascript
// In charts.js
async createMyChart(canvasId, dataManager) {
    await ChartManager.loadChartLibrary();
    const canvas = document.getElementById(canvasId);
    
    // Prepare data
    const data = getChartData();
    
    // Create chart
    this.charts[canvasId] = new Chart(canvas, {
        type: 'bar',  // Chart type
        data: data,
        options: options
    });
}
```

### Adding New Page

```javascript
// Add in HTML: <div data-page="newpage" class="hidden">
// Add navigation link in sidebar
// Add page-specific styles to CSS
// Add initNewpage() function in main.js
```

### Adding New Product Category

```javascript
// Edit dashboard.html category select
<option value="New Category">New Category</option>
```

### Adding User Roles

```javascript
// Extend user object
{
    username: "user",
    role: "admin",  // or "manager", "staff"
    permissions: ["view", "edit", "delete"]
}

// Check permissions before actions
if (user.permissions.includes('delete')) {
    deleteProduct();
}
```

## Testing Scenarios

### Test 1: Add Product
1. Go to Products
2. Fill form with test data
3. Click Save
4. Verify appears in table
5. Check product count on dashboard

### Test 2: Create Sale
1. Go to Sales
2. Add items to bill
3. Apply tax/discount
4. Save
5. Verify invoice number generated
6. Check sales history updated

### Test 3: Inventory Tracking
1. Go to Inventory
2. Add stock in
3. Check product stock updated
4. Add stock out
5. Verify stock decreased

### Test 4: Reports
1. Go to Reports
2. Select different periods
3. Verify calculations correct
4. Check charts render

### Test 5: Data Persistence
1. Add data
2. Refresh page
3. Verify data still there
4. Check localStorage in DevTools

## Development Tips

### Debugging
```javascript
// Check console (F12)
console.log(dataManager.getProducts());

// Check LocalStorage
localStorage.getItem('shop_mgmt_products');

// Check current user
dataManager.getCurrentUser();
```

### Modifying Sample Data
Edit `setSampleData()` in data.js before first load

### Adding Validation
Add logic to form submission handlers

### Customizing Calculations
Edit formula functions in DataManager class

## Deployment

### Local Development
1. Open dashboard.html in browser
2. No server needed
3. All features work offline

### Production Deployment
1. Upload all files to web server
2. No backend required
3. Works from any URL
4. HTTPS recommended for security

### Migration to Backend
1. Create API endpoints matching DataManager methods
2. Replace localStorage calls with fetch()
3. Add error handling
4. Add loading states
5. Implement proper authentication

---

**Document Version:** 1.0.0  
**Last Updated:** February 2026  
**Compatible With:** Modern browsers (Chrome 80+, Firefox 75+, Safari 13+)
