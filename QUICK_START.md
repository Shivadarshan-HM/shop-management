# Quick Start Guide - Shop Management System

## 🚀 Getting Started in 5 Minutes

### Step 1: Open the Application
1. Navigate to the project folder: `Shop managment`
2. Open `login.html` in your web browser
3. You'll see the login page with the ShopMaster logo

### Step 2: Login
Use the demo credentials (pre-filled):
- **Username:** admin
- **Password:** admin123

Or try:
- **Username:** shopowner
- **Password:** owner123

Click "Sign In" → You're now in the dashboard!

---

## 📊 Dashboard Overview

Once logged in, you'll see the main dashboard with:

1. **Key Metrics** (Top Cards)
   - Total Sales Today
   - Total Sales This Month
   - Total Profit
   - Total Products
   - Low Stock Alerts
   - Profit Margin

2. **Charts**
   - Daily Sales Chart (7 days)
   - Revenue by Category (Doughnut)
   - Best Selling Products
   
3. **Tables**
   - Best Selling Items
   - Low Stock Alerts

---

## 📦 Managing Products

### Add a New Product

1. **Navigate to Products Page**
   - Click "📦 Products" in the sidebar

2. **Fill Product Form**
   - **Name:** Samsung 55" TV
   - **Category:** Electronics
   - **Brand:** Samsung
   - **Cost Price:** ₹25000
   - **Selling Price:** ₹35000
   - **Stock Quantity:** 10
   - **Supplier:** Tech Distributor
   - **Warranty:** 2 Years

3. **Save Product**
   - Click "Save Product" button
   - Product appears in the table below

### Edit Product
1. Find product in the table
2. Click "Edit" button
3. Form will be populated with current data
4. Make changes
5. Click "Save Product"

### Delete Product
1. Find product in the table
2. Click "Delete" button
3. Confirm deletion

---

## 💳 Creating Sales (Bills & Invoices)

### Create a New Sale

1. **Go to Sales Page**
   - Click "💳 Sales" in the sidebar

2. **Add Items to Bill**
   - Select a product from dropdown (e.g., "Samsung 55" TV")
   - Click "Add Item" button
   - Item appears in the bill table
   - Adjust quantity if needed (use quantity input)

3. **Add Multiple Items**
   - Repeat above for each product
   - Quantities shown in bill
   - Totals calculated automatically

4. **Apply Tax & Discount** (Optional)
   - Enter Tax Amount: ₹5900
   - Enter Discount Amount: ₹1000
   - Total updates automatically

5. **Save Sale**
   - Click "Save Sale" button
   - Invoice number generated (e.g., INV-001)
   - Sale recorded in history below

### Remove Item from Bill
- Click "Remove" button next to item in bill

### View Sales History
- Scroll down in Sales page
- See all past sales with invoice numbers, dates, and totals
- Click "View" to see details
- Click "Delete" to remove sale

---

## 📋 Inventory Management

### Record Stock Received (Stock In)

1. **Go to Inventory Page**
   - Click "📋 Inventory" in the sidebar

2. **Add Stock In**
   - **Product:** Select product
   - **Movement Type:** Stock In
   - **Quantity:** 50 (units received)
   - **Notes:** Initial stock received

3. **Record Movement**
   - Click "Record Movement"
   - Stock updated automatically
   - Entry appears in history

### Record Stock Sold (Stock Out)

1. **Similar Steps**
   - **Product:** Select product
   - **Movement Type:** Stock Out
   - **Quantity:** 5 (units damaged)
   - **Notes:** Damaged during transport

2. **Save**
   - Click "Record Movement"
   - Stock decreases automatically

### View Inventory History
- Scroll to Inventory Movements table
- See all stock movements with dates
- Shows Stock In and Stock Out transactions

---

## 📈 Reports & Analytics

### Generate Reports

1. **Go to Reports Page**
   - Click "📈 Reports" in the sidebar

2. **Choose Time Period**
   - Click "Today", "This Week", "This Month", or "This Year"
   - Report refreshes with selected period data

3. **View Metrics**
   - **Total Sales:** Revenue for period
   - **Total Profit:** Profit earned
   - **Total Loss:** Loss incurred
   - **Net Profit/Loss:** Final result
   - **Profit Margin:** Percentage

4. **View Charts**
   - **Monthly Profit/Loss:** Trend over 6 months
   - **Category-wise Profit:** Profit by product category

---

## ⚙️ Settings & Customization

### Change Theme (Dark/Light Mode)

1. **Method 1: Header Button**
   - Click moon icon (🌙) in top right
   - Theme toggles between dark and light

2. **Method 2: Settings Page**
   - Click "⚙️ Settings"
   - Click "Toggle Theme" button

### Download Your Data

1. **Go to Settings**
   - Click "⚙️ Settings"

2. **Download Data**
   - Click "📥 Download Data (JSON)"
   - File saved as `shop-data-2024-01-15.json`
   - Contains all products, sales, inventory

### View User Profile
- In Settings page
- See username, name, email
- Click "Logout" to exit

---

## 🔑 Keyboard & Navigation Tips

### Navigation
- Click any page in sidebar to navigate
- Active page highlighted in green
- Header shows current page title

### Sidebar
- Click hamburger (☰) in top left to collapse/expand
- Smaller screen? Sidebar collapses automatically

### Forms
- Press Tab to move between fields
- Press Enter to submit
- Validation shows errors
- Red border = required field

### Modals & Dialogs
- Press Escape to close
- Click outside to close
- Click X button to close

---

## 📊 Sample Data Included

The system comes with demo data:

### Products (6 items)
- Samsung 55" TV
- LG Refrigerator
- Wooden Sofa Set
- Sony Headphones
- Whirlpool Washing Machine
- Dining Table

### Sales (4 transactions)
- Various transactions with different products
- Different dates for testing reports

### Inventory Movements (3 entries)
- Stock received
- Stock sold

---

## 💡 Common Tasks

### Task 1: Check Today's Profit
1. Go to Dashboard
2. View "Total Profit" card at top
3. Or go to Reports → Click "Today"

### Task 2: Find Low Stock Items
1. Go to Dashboard
2. Scroll to "Low Stock Alerts" section
3. See all items needing restocking

### Task 3: Best Selling Product
1. Go to Dashboard
2. Look at "Best Selling Items" table
3. Check chart for visual

### Task 4: Generate Monthly Report
1. Go to Reports
2. Click "This Month"
3. See sales, profit, margins
4. Check category distribution

### Task 5: Backup Data
1. Go to Settings
2. Click "Download Data (JSON)"
3. Save file safely
4. Can restore later by importing

---

## ⚡ Performance Tips

1. **Browser:** Use Chrome for best performance
2. **Data Limit:** LocalStorage ~5-10MB per site
3. **Performance:** Clearing old sales improves speed
4. **Backup:** Download data weekly

---

## 🔒 Data Security

- All data stored locally in your browser
- No data sent to any server
- Your data is completely private
- Clear browsing data = lose all data
- Always backup important data!

---

## ❓ FAQ

**Q: Where is my data stored?**
A: In your browser's LocalStorage (local to your computer)

**Q: Can I access data from another computer?**
A: No, data is local to each browser

**Q: Will my data disappear?**
A: Only if you clear browser data or use "Clear All Data"

**Q: Can multiple users use this?**
A: Yes, 2 demo accounts included (admin/shopowner)

**Q: Can I customize categories?**
A: Edit code in HTML to add/remove categories

**Q: How do I backup data?**
A: Go to Settings → Download Data (JSON)

**Q: How to restore from backup?**
A: Currently manual - import JSON data, can add import feature

---

## 🎯 Next Steps

1. ✅ Add your actual products
2. ✅ Record actual sales
3. ✅ Track inventory
4. ✅ Monitor reports weekly
5. ✅ Backup data monthly
6. ✅ Export to Excel/Sheets as needed

---

## 📞 Need Help?

1. Check this guide again
2. Look at sample data for examples
3. Check browser console (F12) for errors
4. Try with different browser
5. Clear cache and reload

---

**Happy managing! 🚀**
