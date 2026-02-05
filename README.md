# Shop Management System 🏪

A modern, responsive frontend-only Shop Management System for local stores managing inventory, sales, and profitability.

## Features

### 📊 Dashboard
- **Real-time Metrics**
  - Total Sales (Today & Monthly)
  - Total Profit Tracking
  - Low Stock Alerts
  - Product Count
  
- **Visual Analytics**
  - Daily Sales Chart (Last 7 days)
  - Revenue by Category (Doughnut Chart)
  - Best Selling Products
  - Low Stock Alerts Table

### 📦 Product Management
- **CRUD Operations**
  - Add new products
  - Edit existing products
  - Delete products
  - Real-time stock updates

- **Product Fields**
  - Name, Category, Brand
  - Cost Price & Selling Price
  - Stock Quantity
  - Supplier Information
  - Warranty Details

- **Categories Support**
  - Home Appliances
  - Electronics
  - Furniture

### 💳 Sales Management
- **Bill/Invoice Creation**
  - Quick product selection
  - Add multiple items to bill
  - Auto calculate totals
  - Apply tax and discount
  - Save sales history

- **Sales Features**
  - Auto-generated invoice numbers
  - Item quantity management
  - Real-time total calculation
  - Sales history tracking
  - View/Delete sales

### 📋 Inventory Management
- **Stock Movements**
  - Stock In (Receiving)
  - Stock Out (Sales/Damage)
  - Movement notes
  - Date tracking

- **Inventory Tracking**
  - Real-time stock updates
  - Movement history
  - Low stock warnings

### 📈 Reports & Analytics
- **Report Types**
  - Daily Reports
  - Weekly Reports
  - Monthly Reports
  - Yearly Reports

- **Report Metrics**
  - Total Sales Amount
  - Total Profit
  - Total Loss
  - Profit Margin %
  - Category-wise Analysis

- **Charts**
  - Monthly Profit/Loss Trend
  - Category-wise Profit Distribution
  - Best Selling Products
  - Stock Status

### ⚙️ Settings
- **Theme Support**
  - Dark Mode (Default)
  - Light Mode
  - Toggle anywhere

- **Data Management**
  - Download data as JSON
  - Clear all data option
  - User profile view

## Tech Stack

- **Frontend**: Pure HTML5, CSS3, JavaScript (Vanilla)
- **Database**: Browser LocalStorage
- **Charts**: Chart.js 3.9.1
- **No External Frameworks**: Pure vanilla JavaScript

## Project Structure

```
Shop Management/
├── index.html (Login page)
├── dashboard.html (Main application)
├── css/
│   └── style.css (All styling)
├── js/
│   ├── data.js (Data management & CRUD)
│   ├── charts.js (Chart.js integration)
│   └── main.js (UI logic & navigation)
├── images/ (Product images - optional)
└── README.md
```

## Installation & Setup

### 1. Basic Setup
- Clone or download the project
- Open `login.html` in a modern web browser

### 2. Demo Credentials
**Username:** admin  
**Password:** admin123

Alternative:
**Username:** shopowner  
**Password:** owner123

### 3. Features
- No backend server required
- All data saved locally in browser
- Offline-first architecture
- Data persists between sessions

## Usage Guide

### Dashboard
1. Login with demo credentials
2. View real-time sales metrics
3. Monitor low stock alerts
4. Check best-selling products

### Adding Products
1. Go to Products page
2. Fill in product details
3. Click "Save Product"
4. Product appears in inventory

### Creating Sales
1. Go to Sales page
2. Select product from dropdown
3. Click "Add Item"
4. Adjust quantity if needed
5. Apply tax/discount if needed
6. Click "Save Sale"
7. Invoice generated automatically

### Managing Inventory
1. Go to Inventory page
2. Select product
3. Choose Stock In or Stock Out
4. Enter quantity
5. Add notes (optional)
6. Record movement

### Viewing Reports
1. Go to Reports page
2. Choose time period (Today/Week/Month/Year)
3. View profit/loss metrics
4. Check category-wise analysis
5. Download data if needed

## Profit & Loss Calculation

**Profit per item** = Selling Price - Cost Price  
**Loss per item** = Cost Price - Selling Price (if negative)  
**Total Profit** = Sum of all positive differences  
**Profit Margin** = (Total Profit / Total Sales) × 100

## Design Features

### Color Scheme
- **Primary Green**: #00c896 (Success/Positive)
- **Dark Background**: #1f1f1f (Main UI)
- **Darker Background**: #040404 (Page background)
- **Text Colors**: White (#ffffff), Secondary (#b0b0b0)

### UI Components
- Card-based layout for metrics
- Smooth animations and transitions
- Responsive grid system
- Professional typography
- Accessible form elements
- Intuitive modal dialogs

### Responsive Design
- Works on Desktop (1920px+)
- Tablet friendly (768px - 1024px)
- Mobile responsive (320px - 767px)
- Sidebar collapses on smaller screens
- Touch-friendly buttons

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Data Storage

All data is stored in browser's **LocalStorage**:
- Products list
- Sales history
- Inventory movements
- User sessions
- User preferences

**Storage Key Prefix:** `shop_mgmt_`

## Advanced Features

### Charts & Analytics
- Chart.js library for visualization
- Interactive charts with tooltips
- Daily sales trends
- Category distribution
- Monthly profit tracking

### Data Export
- Download data as JSON
- Compatible with Excel/Sheets
- Data backup feature

### Auto-calculations
- Invoice totals
- Tax calculations
- Profit margins
- Stock levels

## Extending to Backend

The system is designed to migrate to a backend easily:

1. **Database**: Replace LocalStorage with API calls
2. **Authentication**: Integrate with proper auth system
3. **API Endpoints**: 
   - `/api/products` - CRUD operations
   - `/api/sales` - Sales management
   - `/api/inventory` - Inventory tracking
   - `/api/reports` - Reports generation

### Code Structure for Backend Migration

The `data.js` file contains all CRUD operations wrapped in a `DataManager` class. Simply replace the storage methods:

```javascript
// Replace localStorage.setItem() with API POST
// Replace localStorage.getItem() with API GET
// Add error handling and loading states
```

## Sample Data

The system comes with pre-populated sample data:
- 6 sample products (various categories)
- 4 sample sales transactions
- 3 sample inventory movements
- 2 demo user accounts

## Keyboard Shortcuts

- `Escape` - Close modals
- `Enter` - Submit forms

## Tips & Best Practices

1. **Regular Backups**: Download data weekly
2. **Data Validation**: Forms validate before submission
3. **Stock Alerts**: Always monitor low stock section
4. **Profit Analysis**: Check reports regularly
5. **User Management**: Add multiple users in Settings

## Troubleshooting

### Data not saving?
- Check browser LocalStorage is enabled
- Clear cache and reload
- Check browser console for errors

### Charts not displaying?
- Ensure Chart.js CDN is accessible
- Check internet connection
- Verify canvas IDs match

### Sidebar not collapsing?
- Check localStorage permission
- Clear browser storage
- Try in different browser

## Future Enhancements

- [ ] Photo upload for products
- [ ] Barcode scanning
- [ ] Multi-user roles (Admin/Manager/Staff)
- [ ] Customer management
- [ ] PDF invoice generation
- [ ] Email notifications
- [ ] SMS alerts for low stock
- [ ] Advanced filtering & search
- [ ] Custom date range reports
- [ ] Expense tracking

## License

Free to use and modify for personal/commercial use.

## Support

For issues or feature requests, check:
1. Browser console (F12) for errors
2. Ensure you're using supported browser
3. Verify JavaScript is enabled
4. Check LocalStorage quota (usually 5-10MB)

## Version Info

**Version**: 1.0.0  
**Created**: 2024  
**Technology**: HTML5, CSS3, JavaScript (Vanilla)  
**Last Updated**: February 2026

---

**Made with ❤️ for small business owners**
