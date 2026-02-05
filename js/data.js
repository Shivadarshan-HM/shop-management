/**
 * Shop Management System - Data Management Module
 * Handles all data operations using LocalStorage
 */

class DataManager {
    constructor() {
        this.storagePrefix = 'shop_mgmt_';
        this.initializeData();
    }

    /**
     * Initialize sample data in localStorage if not exists
     */
    initializeData() {
        if (!this.get('initialized')) {
            this.setSampleData();
            this.set('initialized', true);
        }
    }

    /**
     * Set sample/demo data
     */
    setSampleData() {
        // Sample Products
        const products = [
            {
                id: 1,
                name: 'Samsung 55" 4K Smart TV',
                category: 'Electronics',
                brand: 'Samsung',
                costPrice: 25000,
                sellingPrice: 35000,
                stock: 15,
                supplier: 'Tech Distributor Ltd',
                warranty: '2 Years',
                image: null,
                dateAdded: new Date().toISOString(),
                expiryDate: null
            },
            {
                id: 2,
                name: 'LG Refrigerator 350L',
                category: 'Home Appliances',
                brand: 'LG',
                costPrice: 18000,
                sellingPrice: 24000,
                stock: 8,
                supplier: 'White Goods Supplier',
                warranty: '3 Years',
                image: null,
                dateAdded: new Date().toISOString(),
                expiryDate: null
            },
            {
                id: 3,
                name: 'Wooden Sofa Set (3-seater)',
                category: 'Furniture',
                brand: 'HomeComfort',
                costPrice: 12000,
                sellingPrice: 18000,
                stock: 5,
                supplier: 'Furniture Hub',
                warranty: '1 Year',
                image: null,
                dateAdded: new Date().toISOString(),
                expiryDate: null
            },
            {
                id: 4,
                name: 'Sony Headphones WH-1000XM4',
                category: 'Electronics',
                brand: 'Sony',
                costPrice: 8000,
                sellingPrice: 12000,
                stock: 25,
                supplier: 'Tech Distributor Ltd',
                warranty: '1 Year',
                image: null,
                dateAdded: new Date().toISOString(),
                expiryDate: null
            },
            {
                id: 5,
                name: 'Whirlpool Washing Machine',
                category: 'Home Appliances',
                brand: 'Whirlpool',
                costPrice: 15000,
                sellingPrice: 22000,
                stock: 3,
                supplier: 'White Goods Supplier',
                warranty: '2 Years',
                image: null,
                dateAdded: new Date().toISOString(),
                expiryDate: null
            },
            {
                id: 6,
                name: 'Dining Table (Wood)',
                category: 'Furniture',
                brand: 'ArtisanFurniture',
                costPrice: 8000,
                sellingPrice: 12000,
                stock: 12,
                supplier: 'Furniture Hub',
                warranty: '1 Year',
                image: null,
                dateAdded: new Date().toISOString(),
                expiryDate: null
            }
        ];

        // Sample Sales
        const sales = [
            {
                id: 1,
                invoiceNo: 'INV-001',
                date: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
                items: [
                    { productId: 1, quantity: 1, price: 35000 },
                    { productId: 4, quantity: 2, price: 12000 }
                ],
                subtotal: 59000,
                tax: 5900,
                discount: 2000,
                total: 62900,
                status: 'completed'
            },
            {
                id: 2,
                invoiceNo: 'INV-002',
                date: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(),
                items: [
                    { productId: 2, quantity: 1, price: 24000 }
                ],
                subtotal: 24000,
                tax: 2400,
                discount: 0,
                total: 26400,
                status: 'completed'
            },
            {
                id: 3,
                invoiceNo: 'INV-003',
                date: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
                items: [
                    { productId: 3, quantity: 1, price: 18000 },
                    { productId: 5, quantity: 1, price: 22000 }
                ],
                subtotal: 40000,
                tax: 4000,
                discount: 1000,
                total: 43000,
                status: 'completed'
            },
            {
                id: 4,
                invoiceNo: 'INV-004',
                date: new Date().toISOString(),
                items: [
                    { productId: 6, quantity: 2, price: 12000 }
                ],
                subtotal: 24000,
                tax: 2400,
                discount: 0,
                total: 26400,
                status: 'completed'
            }
        ];

        // Sample Inventory Movements
        const inventoryMovements = [
            {
                id: 1,
                productId: 1,
                type: 'stock_in',
                quantity: 10,
                date: new Date(new Date().setDate(new Date().getDate() - 10)).toISOString(),
                notes: 'Initial stock received'
            },
            {
                id: 2,
                productId: 1,
                type: 'stock_out',
                quantity: 1,
                date: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
                notes: 'Sold - INV-001'
            },
            {
                id: 3,
                productId: 2,
                type: 'stock_in',
                quantity: 5,
                date: new Date(new Date().setDate(new Date().getDate() - 15)).toISOString(),
                notes: 'Stock received'
            }
        ];

        // Sample Users
        const users = [
            {
                username: 'admin',
                password: 'admin123',
                name: 'Admin User',
                email: 'admin@shop.com'
            },
            {
                username: 'shopowner',
                password: 'owner123',
                name: 'Shop Owner',
                email: 'owner@shop.com'
            }
        ];

        this.set('products', products);
        this.set('sales', sales);
        this.set('inventoryMovements', inventoryMovements);
        this.set('users', users);
        this.set('currentUser', null);
    }

    /**
     * Generic set method
     */
    set(key, value) {
        try {
            localStorage.setItem(this.storagePrefix + key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Error saving data:', error);
            return false;
        }
    }

    /**
     * Generic get method
     */
    get(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(this.storagePrefix + key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error('Error retrieving data:', error);
            return defaultValue;
        }
    }

    /**
     * Clear all data
     */
    clear() {
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith(this.storagePrefix)) {
                localStorage.removeItem(key);
            }
        });
    }

    // ==================== PRODUCT MANAGEMENT ====================

    /**
     * Get all products
     */
    getProducts() {
        return this.get('products', []);
    }

    /**
     * Get single product by ID
     */
    getProduct(id) {
        const products = this.getProducts();
        return products.find(p => p.id === id);
    }

    /**
     * Add new product
     */
    addProduct(product) {
        const products = this.getProducts();
        const newId = Math.max(...products.map(p => p.id), 0) + 1;
        product.id = newId;
        product.dateAdded = new Date().toISOString();
        products.push(product);
        this.set('products', products);
        return product;
    }

    /**
     * Update product
     */
    updateProduct(id, updatedData) {
        const products = this.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = { ...products[index], ...updatedData };
            this.set('products', products);
            return products[index];
        }
        return null;
    }

    /**
     * Delete product
     */
    deleteProduct(id) {
        const products = this.getProducts();
        const filtered = products.filter(p => p.id !== id);
        this.set('products', filtered);
        return true;
    }

    /**
     * Get products by category
     */
    getProductsByCategory(category) {
        const products = this.getProducts();
        return products.filter(p => p.category === category);
    }

    /**
     * Get low stock products
     */
    getLowStockProducts(threshold = 5) {
        const products = this.getProducts();
        return products.filter(p => p.stock < threshold);
    }

    /**
     * Calculate product profit
     */
    calculateProfit(product) {
        return product.sellingPrice - product.costPrice;
    }

    /**
     * Calculate product loss
     */
    calculateLoss(product) {
        if (product.sellingPrice < product.costPrice) {
            return product.costPrice - product.sellingPrice;
        }
        return 0;
    }

    // ==================== SALES MANAGEMENT ====================

    /**
     * Get all sales
     */
    getSales() {
        return this.get('sales', []);
    }

    /**
     * Get single sale by ID
     */
    getSale(id) {
        const sales = this.getSales();
        return sales.find(s => s.id === id);
    }

    /**
     * Add new sale
     */
    addSale(sale) {
        const sales = this.getSales();
        const newId = Math.max(...sales.map(s => s.id), 0) + 1;
        sale.id = newId;
        sale.date = new Date().toISOString();
        sale.status = 'completed';
        sales.push(sale);
        this.set('sales', sales);
        return sale;
    }

    /**
     * Update sale
     */
    updateSale(id, updatedData) {
        const sales = this.getSales();
        const index = sales.findIndex(s => s.id === id);
        if (index !== -1) {
            sales[index] = { ...sales[index], ...updatedData };
            this.set('sales', sales);
            return sales[index];
        }
        return null;
    }

    /**
     * Delete sale
     */
    deleteSale(id) {
        const sales = this.getSales();
        const filtered = sales.filter(s => s.id !== id);
        this.set('sales', filtered);
        return true;
    }

    /**
     * Get total sales amount
     */
    getTotalSales(startDate = null, endDate = null) {
        const sales = this.getSales();
        return sales
            .filter(s => {
                if (!startDate || !endDate) return true;
                const saleDate = new Date(s.date);
                return saleDate >= startDate && saleDate <= endDate;
            })
            .reduce((sum, s) => sum + s.total, 0);
    }

    /**
     * Get total profit
     */
    getTotalProfit(startDate = null, endDate = null) {
        const sales = this.getSales().filter(s => {
            if (!startDate || !endDate) return true;
            const saleDate = new Date(s.date);
            return saleDate >= startDate && saleDate <= endDate;
        });

        const products = this.getProducts();
        let totalProfit = 0;

        sales.forEach(sale => {
            sale.items.forEach(item => {
                const product = products.find(p => p.id === item.productId);
                if (product) {
                    const profit = (product.sellingPrice - product.costPrice) * item.quantity;
                    totalProfit += profit;
                }
            });
        });

        return totalProfit;
    }

    /**
     * Get sales by date range
     */
    getSalesByDateRange(startDate, endDate) {
        const sales = this.getSales();
        return sales.filter(s => {
            const saleDate = new Date(s.date);
            return saleDate >= startDate && saleDate <= endDate;
        });
    }

    /**
     * Get today's sales
     */
    getTodaysSales() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        return this.getSalesByDateRange(today, tomorrow);
    }

    /**
     * Get this month's sales
     */
    getMonthSales() {
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        return this.getSalesByDateRange(firstDay, lastDay);
    }

    /**
     * Get best selling products
     */
    getBestSellingProducts(limit = 5) {
        const sales = this.getSales();
        const products = this.getProducts();
        const productsSold = {};

        sales.forEach(sale => {
            sale.items.forEach(item => {
                if (!productsSold[item.productId]) {
                    productsSold[item.productId] = 0;
                }
                productsSold[item.productId] += item.quantity;
            });
        });

        return Object.entries(productsSold)
            .map(([productId, quantity]) => ({
                product: products.find(p => p.id === parseInt(productId)),
                quantity: quantity
            }))
            .filter(item => item.product)
            .sort((a, b) => b.quantity - a.quantity)
            .slice(0, limit);
    }

    // ==================== INVENTORY MANAGEMENT ====================

    /**
     * Get all inventory movements
     */
    getInventoryMovements() {
        return this.get('inventoryMovements', []);
    }

    /**
     * Add inventory movement (stock in/out)
     */
    addInventoryMovement(movement) {
        const movements = this.getInventoryMovements();
        const newId = Math.max(...movements.map(m => m.id), 0) + 1;
        movement.id = newId;
        movement.date = new Date().toISOString();
        movements.push(movement);
        this.set('inventoryMovements', movements);

        // Update product stock
        const product = this.getProduct(movement.productId);
        if (product) {
            const newStock = movement.type === 'stock_in'
                ? product.stock + movement.quantity
                : product.stock - movement.quantity;
            this.updateProduct(movement.productId, { stock: Math.max(0, newStock) });
        }

        return movement;
    }

    /**
     * Get inventory movements for a product
     */
    getProductInventoryMovements(productId) {
        const movements = this.getInventoryMovements();
        return movements.filter(m => m.productId === productId);
    }

    /**
     * Get stock in movements
     */
    getStockInMovements() {
        const movements = this.getInventoryMovements();
        return movements.filter(m => m.type === 'stock_in');
    }

    /**
     * Get stock out movements
     */
    getStockOutMovements() {
        const movements = this.getInventoryMovements();
        return movements.filter(m => m.type === 'stock_out');
    }

    /**
     * Get total stock in
     */
    getTotalStockIn(startDate = null, endDate = null) {
        const movements = this.getStockInMovements();
        return movements
            .filter(m => {
                if (!startDate || !endDate) return true;
                const moveDate = new Date(m.date);
                return moveDate >= startDate && moveDate <= endDate;
            })
            .reduce((sum, m) => sum + m.quantity, 0);
    }

    /**
     * Get total stock out
     */
    getTotalStockOut(startDate = null, endDate = null) {
        const movements = this.getStockOutMovements();
        return movements
            .filter(m => {
                if (!startDate || !endDate) return true;
                const moveDate = new Date(m.date);
                return moveDate >= startDate && moveDate <= endDate;
            })
            .reduce((sum, m) => sum + m.quantity, 0);
    }

    // ==================== USER MANAGEMENT ====================

    /**
     * Get all users
     */
    getUsers() {
        return this.get('users', []);
    }

    /**
     * Login user
     */
    login(username, password) {
        const users = this.getUsers();
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            this.set('currentUser', { username: user.username, name: user.name, email: user.email });
            return true;
        }
        return false;
    }

    /**
     * Get current user
     */
    getCurrentUser() {
        return this.get('currentUser', null);
    }

    /**
     * Logout current user
     */
    logout() {
        this.set('currentUser', null);
    }

    /**
     * Add new user
     */
    addUser(user) {
        const users = this.getUsers();
        users.push(user);
        this.set('users', users);
        return true;
    }

    // ==================== REPORTS & ANALYTICS ====================

    /**
     * Get dashboard summary
     */
    getDashboardSummary() {
        const todaysSales = this.getTodaysSales();
        const monthSales = this.getMonthSales();
        const products = this.getProducts();
        const lowStockProducts = this.getLowStockProducts();

        const todayTotal = todaysSales.reduce((sum, s) => sum + s.total, 0);
        const monthTotal = monthSales.reduce((sum, s) => sum + s.total, 0);

        return {
            totalSalesToday: todayTotal,
            totalSalesMonth: monthTotal,
            totalProducts: products.length,
            totalProfit: this.getTotalProfit(),
            lowStockAlerts: lowStockProducts.length,
            bestSellingItems: this.getBestSellingProducts(5)
        };
    }

    /**
     * Get sales report
     */
    getSalesReport(startDate, endDate) {
        const sales = this.getSalesByDateRange(startDate, endDate);
        return {
            totalSales: sales.length,
            totalAmount: sales.reduce((sum, s) => sum + s.total, 0),
            totalTax: sales.reduce((sum, s) => sum + s.tax, 0),
            totalDiscount: sales.reduce((sum, s) => sum + s.discount, 0),
            sales: sales
        };
    }

    /**
     * Get profit and loss report
     */
    getProfitLossReport(startDate, endDate) {
        const sales = this.getSalesByDateRange(startDate, endDate);
        const products = this.getProducts();
        let totalProfit = 0;
        let totalLoss = 0;
        let totalSalesAmount = 0;
        let totalCostAmount = 0;

        sales.forEach(sale => {
            sale.items.forEach(item => {
                const product = products.find(p => p.id === item.productId);
                if (product) {
                    const quantity = item.quantity;
                    const saleAmount = product.sellingPrice * quantity;
                    const costAmount = product.costPrice * quantity;
                    const profit = saleAmount - costAmount;

                    totalSalesAmount += saleAmount;
                    totalCostAmount += costAmount;

                    if (profit > 0) {
                        totalProfit += profit;
                    } else if (profit < 0) {
                        totalLoss += Math.abs(profit);
                    }
                }
            });
        });

        return {
            totalSales: totalSalesAmount,
            totalCost: totalCostAmount,
            totalProfit: totalProfit,
            totalLoss: totalLoss,
            netProfitLoss: totalProfit - totalLoss,
            profitMargin: totalSalesAmount > 0 ? ((totalProfit / totalSalesAmount) * 100).toFixed(2) : 0
        };
    }

    /**
     * Get category-wise sales
     */
    getCategoryWiseSales(startDate, endDate) {
        const sales = this.getSalesByDateRange(startDate, endDate);
        const products = this.getProducts();
        const categorySales = {};

        sales.forEach(sale => {
            sale.items.forEach(item => {
                const product = products.find(p => p.id === item.productId);
                if (product) {
                    if (!categorySales[product.category]) {
                        categorySales[product.category] = 0;
                    }
                    categorySales[product.category] += item.price * item.quantity;
                }
            });
        });

        return categorySales;
    }

    /**
     * Get daily sales data for charts
     */
    getDailySalesData(days = 7) {
        const sales = this.getSales();
        const data = {};

        // Initialize dates
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toLocaleDateString();
            data[dateStr] = 0;
        }

        // Fill with actual data
        sales.forEach(sale => {
            const saleDate = new Date(sale.date);
            const dateStr = saleDate.toLocaleDateString();
            if (data.hasOwnProperty(dateStr)) {
                data[dateStr] += sale.total;
            }
        });

        return {
            labels: Object.keys(data),
            data: Object.values(data)
        };
    }

    /**
     * Generate next invoice number
     */
    generateInvoiceNumber() {
        const sales = this.getSales();
        const lastInvoice = sales.length > 0
            ? Math.max(...sales.map(s => parseInt(s.invoiceNo.split('-')[1])))
            : 0;
        return `INV-${String(lastInvoice + 1).padStart(3, '0')}`;
    }
}

// Create global instance
const dataManager = new DataManager();
