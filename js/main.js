/**
 * Shop Management System - Main Module
 * Handles all page functionality and navigation
 */

class ShopManager {
    constructor() {
        this.currentPage = null;
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        try {
            this.setupEventListeners();
            this.checkAuth();
        } catch (error) {
            console.error('Error initializing ShopManager:', error);
        }
    }

    /**
     * Setup global event listeners
     */
    setupEventListeners() {
        // Sidebar toggle
        const toggleBtn = document.querySelector('.toggle-sidebar');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggleSidebar());
        }

        // Navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                if (page) {
                    this.navigateTo(page);
                }
            });
        });

        // Dark/Light mode toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }

        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) this.closeModal(modal);
            });
        });

        // Close modal on outside click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal(modal);
            });
        });
    }

    /**
     * Check if user is authenticated
     */
    checkAuth() {
        // Authentication is handled via auto-login or manual login
        // This method can be used for additional auth checks if needed
    }

    /**
     * Toggle sidebar
     */
    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.toggle('collapsed');
            localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
        }
    }

    /**
     * Navigate to page
     */
    navigateTo(page) {
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === page) {
                link.classList.add('active');
            }
        });

        // Hide all pages and show selected (only direct children of content-wrapper)
        document.querySelectorAll('.content-wrapper > [data-page]').forEach(el => {
            el.classList.add('hidden');
        });

        const pageEl = document.querySelector(`.content-wrapper > [data-page="${page}"]`);
        if (pageEl) {
            pageEl.classList.remove('hidden');
            this.currentPage = page;

            // Update header title
            const headerTitle = document.querySelector('.header-title h1');
            if (headerTitle) {
                headerTitle.textContent = this.capitalize(page);
            }

            // Call page-specific init function if exists
            const initFunc = window[`init${this.capitalize(page)}`];
            if (typeof initFunc === 'function') {
                initFunc();
            }
        }
    }

    /**
     * Capitalize string
     */
    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    /**
     * Show modal
     */
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
        }
    }

    /**
     * Close modal
     */
    closeModal(modal) {
        if (typeof modal === 'string') {
            modal = document.getElementById(modal);
        }
        if (modal) {
            modal.classList.remove('show');
        }
    }

    /**
     * Show message
     */
    showMessage(message, type = 'success') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `${type}-message`;
        messageDiv.innerHTML = `<span>${message}</span>`;
        document.body.appendChild(messageDiv);

        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }

    /**
     * Format currency
     */
    static formatCurrency(value) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(value);
    }

    /**
     * Format date
     */
    static formatDate(date) {
        return new Date(date).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    /**
     * Format date time
     */
    static formatDateTime(date) {
        return new Date(date).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    /**
     * Toggle theme
     */
    toggleTheme() {
        document.body.classList.toggle('light-mode');
        const isDark = !document.body.classList.contains('light-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        // Update toggle icon
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.textContent = isDark ? '🌙' : '☀️';
        }
    }

    /**
     * Load theme preference
     */
    static loadTheme() {
        const theme = localStorage.getItem('theme') || 'dark';
        if (theme === 'light') {
            document.body.classList.add('light-mode');
        }
        
        // Set initial toggle icon
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
        }
    }

    /**
     * Logout
     */
    logout() {
        dataManager.logout();
        window.location.href = 'login.html';
    }
}

// ==================== DASHBOARD PAGE ====================

function initDashboard() {
    const summary = dataManager.getDashboardSummary();

    // Update cards
    const updateCard = (selector, value) => {
        const el = document.querySelector(selector);
        if (el) el.textContent = value;
    };

    updateCard('[data-card="sales-today"]', ShopManager.formatCurrency(summary.totalSalesToday));
    updateCard('[data-card="sales-month"]', ShopManager.formatCurrency(summary.totalSalesMonth));
    updateCard('[data-card="total-profit"]', ShopManager.formatCurrency(summary.totalProfit));
    updateCard('[data-card="total-products"]', summary.totalProducts);
    updateCard('[data-card="low-stock"]', summary.lowStockAlerts);

    // Create charts
    chartManager.createSalesChart('salesChart', dataManager);
    chartManager.createRevenueChart('revenueChart', dataManager);
    chartManager.createBestSellingChart('bestSellingChart', dataManager);

    // Update best selling items
    const bestSellingList = document.getElementById('bestSellingList');
    if (bestSellingList) {
        bestSellingList.innerHTML = summary.bestSellingItems
            .map(item => `
                <tr>
                    <td>${item.product.name}</td>
                    <td class="text-right">${item.quantity} units</td>
                    <td class="text-right">${ShopManager.formatCurrency(item.product.sellingPrice * item.quantity)}</td>
                </tr>
            `)
            .join('');
    }

    // Update low stock alerts
    const lowStockList = document.getElementById('lowStockList');
    if (lowStockList) {
        const lowStockItems = dataManager.getLowStockProducts();
        lowStockList.innerHTML = lowStockItems
            .slice(0, 5)
            .map(item => `
                <tr>
                    <td>${item.name}</td>
                    <td><span class="badge badge-warning">${item.stock} items</span></td>
                </tr>
            `)
            .join('');
    }
}

// ==================== PRODUCTS PAGE ====================

function initProducts() {
    loadProductsList();
    setupProductFormListeners();
}

function loadProductsList() {
    const products = dataManager.getProducts();
    const tbody = document.querySelector('#productsTable tbody');
    
    if (tbody) {
        tbody.innerHTML = products
            .map(product => `
                <tr>
                    <td>${product.name}</td>
                    <td><span class="badge badge-info">${product.category}</span></td>
                    <td>${product.brand}</td>
                    <td class="text-right">${ShopManager.formatCurrency(product.costPrice)}</td>
                    <td class="text-right">${ShopManager.formatCurrency(product.sellingPrice)}</td>
                    <td class="text-right"><span class="badge ${product.stock < 5 ? 'badge-danger' : 'badge-success'}">${product.stock}</span></td>
                    <td class="text-right">${ShopManager.formatCurrency(dataManager.calculateProfit(product))}</td>
                    <td>
                        <button class="btn btn-sm btn-secondary" onclick="editProduct(${product.id})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
                    </td>
                </tr>
            `)
            .join('');
    }
}

function setupProductFormListeners() {
    const form = document.getElementById('productForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const product = {
                name: formData.get('name'),
                category: formData.get('category'),
                brand: formData.get('brand'),
                costPrice: parseFloat(formData.get('costPrice')),
                sellingPrice: parseFloat(formData.get('sellingPrice')),
                stock: parseInt(formData.get('stock')),
                supplier: formData.get('supplier'),
                warranty: formData.get('warranty'),
                image: null
            };

            const productId = document.getElementById('productId').value;
            if (productId) {
                dataManager.updateProduct(parseInt(productId), product);
                shopManager.showMessage('Product updated successfully!');
            } else {
                dataManager.addProduct(product);
                shopManager.showMessage('Product added successfully!');
            }

            form.reset();
            document.getElementById('productId').value = '';
            loadProductsList();
        });
    }

    // Add product button
    const addBtn = document.getElementById('addProductBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            document.getElementById('productForm').reset();
            document.getElementById('productId').value = '';
        });
    }
}

function editProduct(id) {
    const product = dataManager.getProduct(id);
    if (product) {
        document.getElementById('productId').value = id;
        document.getElementById('productName').value = product.name;
        document.getElementById('category').value = product.category;
        document.getElementById('brand').value = product.brand;
        document.getElementById('costPrice').value = product.costPrice;
        document.getElementById('sellingPrice').value = product.sellingPrice;
        document.getElementById('stock').value = product.stock;
        document.getElementById('supplier').value = product.supplier;
        document.getElementById('warranty').value = product.warranty;

        // Scroll to form
        document.getElementById('productForm').scrollIntoView({ behavior: 'smooth' });
    }
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        dataManager.deleteProduct(id);
        shopManager.showMessage('Product deleted successfully!');
        loadProductsList();
    }
}

// ==================== SALES PAGE ====================

function initSales() {
    loadSalesList();
    setupBillForm();
}

function setupBillForm() {
    const form = document.getElementById('billForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const items = [];
            document.querySelectorAll('.bill-item').forEach(row => {
                const productId = parseInt(row.dataset.productId);
                const quantity = parseInt(row.querySelector('.item-quantity').value);
                const product = dataManager.getProduct(productId);

                if (product && quantity > 0) {
                    items.push({
                        productId: productId,
                        quantity: quantity,
                        price: product.sellingPrice
                    });
                }
            });

            if (items.length === 0) {
                alert('Please add items to bill');
                return;
            }

            const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = parseFloat(document.getElementById('taxAmount').value) || 0;
            const discount = parseFloat(document.getElementById('discountAmount').value) || 0;

            const sale = {
                invoiceNo: dataManager.generateInvoiceNumber(),
                items: items,
                subtotal: subtotal,
                tax: tax,
                discount: discount,
                total: subtotal + tax - discount
            };

            dataManager.addSale(sale);
            shopManager.showMessage('Sale recorded successfully!');
            form.reset();
            clearBillItems();
            loadSalesList();
        });
    }

    // Add product to bill
    const addItemBtn = document.getElementById('addItemBtn');
    if (addItemBtn) {
        addItemBtn.addEventListener('click', () => {
            const productId = document.getElementById('productSelect').value;
            if (!productId) {
                alert('Please select a product');
                return;
            }

            const product = dataManager.getProduct(parseInt(productId));
            if (product) {
                addBillItem(product);
            }
        });
    }

    // Calculate totals when items change
    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('item-quantity') || e.target.id === 'taxAmount' || e.target.id === 'discountAmount') {
            calculateBillTotals();
        }
    });
}

function addBillItem(product) {
    const billItemsTable = document.getElementById('billItems');
    if (!billItemsTable) return;

    // Check if product already exists
    const existingRow = billItemsTable.querySelector(`tr[data-product-id="${product.id}"]`);
    if (existingRow) {
        const qtyInput = existingRow.querySelector('.item-quantity');
        qtyInput.value = parseInt(qtyInput.value) + 1;
    } else {
        const row = document.createElement('tr');
        row.className = 'bill-item';
        row.dataset.productId = product.id;
        row.innerHTML = `
            <td>${product.name}</td>
            <td class="text-right">${ShopManager.formatCurrency(product.sellingPrice)}</td>
            <td><input type="number" class="item-quantity" value="1" min="1" max="${product.stock}" style="width: 60px; padding: 6px; background-color: #2a2a2a; border: 1px solid #444; color: #fff; border-radius: 4px;"></td>
            <td class="text-right item-total">${ShopManager.formatCurrency(product.sellingPrice)}</td>
            <td><button type="button" class="btn btn-sm btn-danger" onclick="removeBillItem(${product.id})">Remove</button></td>
        `;
        billItemsTable.appendChild(row);
    }

    calculateBillTotals();
}

function removeBillItem(productId) {
    const row = document.querySelector(`tr[data-product-id="${productId}"]`);
    if (row) {
        row.remove();
        calculateBillTotals();
    }
}

function clearBillItems() {
    const billItemsTable = document.getElementById('billItems');
    if (billItemsTable) {
        billItemsTable.innerHTML = '';
    }
}

function calculateBillTotals() {
    let subtotal = 0;

    document.querySelectorAll('.bill-item').forEach(row => {
        const priceText = row.querySelector('td:nth-child(2)').textContent;
        const price = parseFloat(priceText.replace(/[^\d.]/g, ''));
        const qty = parseInt(row.querySelector('.item-quantity').value);
        const total = price * qty;

        row.querySelector('.item-total').textContent = ShopManager.formatCurrency(total);
        subtotal += total;
    });

    const tax = parseFloat(document.getElementById('taxAmount').value) || 0;
    const discount = parseFloat(document.getElementById('discountAmount').value) || 0;
    const total = subtotal + tax - discount;

    document.getElementById('subtotalAmount').textContent = ShopManager.formatCurrency(subtotal);
    document.getElementById('totalAmount').textContent = ShopManager.formatCurrency(total);
}

function loadSalesList() {
    const sales = dataManager.getSales();
    const tbody = document.querySelector('#salesTable tbody');

    if (tbody) {
        tbody.innerHTML = sales
            .reverse()
            .map(sale => `
                <tr>
                    <td>${sale.invoiceNo}</td>
                    <td>${ShopManager.formatDate(sale.date)}</td>
                    <td class="text-right">${sale.items.length}</td>
                    <td class="text-right">${ShopManager.formatCurrency(sale.subtotal)}</td>
                    <td class="text-right">${ShopManager.formatCurrency(sale.total)}</td>
                    <td><span class="badge badge-success">${sale.status}</span></td>
                    <td>
                        <button class="btn btn-sm btn-secondary" onclick="viewSale(${sale.id})">View</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteSale(${sale.id})">Delete</button>
                    </td>
                </tr>
            `)
            .join('');
    }
}

function viewSale(id) {
    const sale = dataManager.getSale(id);
    if (sale) {
        alert(`Invoice: ${sale.invoiceNo}\nTotal: ${ShopManager.formatCurrency(sale.total)}\nDate: ${ShopManager.formatDateTime(sale.date)}`);
    }
}

function deleteSale(id) {
    if (confirm('Are you sure you want to delete this sale?')) {
        dataManager.deleteSale(id);
        shopManager.showMessage('Sale deleted successfully!');
        loadSalesList();
    }
}

// ==================== INVENTORY PAGE ====================

function initInventory() {
    loadInventoryList();
    setupInventoryForm();
}

function setupInventoryForm() {
    const form = document.getElementById('inventoryForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const movement = {
                productId: parseInt(document.getElementById('inventoryProduct').value),
                type: document.getElementById('movementType').value,
                quantity: parseInt(document.getElementById('movementQty').value),
                notes: document.getElementById('movementNotes').value
            };

            if (!movement.productId || !movement.quantity) {
                alert('Please fill all required fields');
                return;
            }

            dataManager.addInventoryMovement(movement);
            shopManager.showMessage('Inventory updated successfully!');
            form.reset();
            loadInventoryList();
        });
    }
}

function loadInventoryList() {
    const movements = dataManager.getInventoryMovements();
    const tbody = document.querySelector('#inventoryTable tbody');

    if (tbody) {
        tbody.innerHTML = movements
            .reverse()
            .slice(0, 50)
            .map(movement => {
                const product = dataManager.getProduct(movement.productId);
                return `
                    <tr>
                        <td>${ShopManager.formatDate(movement.date)}</td>
                        <td>${product?.name || 'Unknown'}</td>
                        <td><span class="badge ${movement.type === 'stock_in' ? 'badge-success' : 'badge-danger'}">${movement.type === 'stock_in' ? 'Stock In' : 'Stock Out'}</span></td>
                        <td class="text-right">${movement.quantity}</td>
                        <td>${movement.notes}</td>
                    </tr>
                `;
            })
            .join('');
    }
}

// ==================== REPORTS PAGE ====================

function initReports() {
    generateTodaysReport();
    setupReportFilters();
    chartManager.createMonthlyPLChart('monthlyPLChart', dataManager);
    chartManager.createCategoryProfitChart('categoryProfitChart', dataManager);
}

function setupReportFilters() {
    const filterBtns = document.querySelectorAll('[data-report-filter]');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.reportFilter;
            if (filter === 'today') generateTodaysReport();
            else if (filter === 'week') generateWeekReport();
            else if (filter === 'month') generateMonthReport();
            else if (filter === 'year') generateYearReport();
        });
    });
}

function generateTodaysReport() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    showPLReport(today, tomorrow, 'Today\'s Report');
}

function generateWeekReport() {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 7);
    showPLReport(startDate, endDate, 'Weekly Report');
}

function generateMonthReport() {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    showPLReport(startDate, endDate, 'Monthly Report');
}

function generateYearReport() {
    const now = new Date();
    const startDate = new Date(now.getFullYear(), 0, 1);
    const endDate = new Date(now.getFullYear(), 11, 31);
    showPLReport(startDate, endDate, 'Yearly Report');
}

function showPLReport(startDate, endDate, title) {
    const report = dataManager.getProfitLossReport(startDate, endDate);
    const salesReport = dataManager.getSalesReport(startDate, endDate);

    const reportDiv = document.getElementById('reportSummary');
    if (reportDiv) {
        reportDiv.innerHTML = `
            <div class="cards-grid">
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">Total Sales</span>
                    </div>
                    <div class="card-value">${ShopManager.formatCurrency(report.totalSales)}</div>
                    <div class="card-footer">
                        <span>${salesReport.totalSales} transactions</span>
                    </div>
                </div>
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">Total Profit</span>
                    </div>
                    <div class="card-value" style="color: #10b981;">${ShopManager.formatCurrency(report.totalProfit)}</div>
                </div>
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">Total Loss</span>
                    </div>
                    <div class="card-value" style="color: #ef4444;">${ShopManager.formatCurrency(report.totalLoss)}</div>
                </div>
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">Net Profit/Loss</span>
                    </div>
                    <div class="card-value" style="color: ${report.netProfitLoss >= 0 ? '#10b981' : '#ef4444'};">${ShopManager.formatCurrency(report.netProfitLoss)}</div>
                    <div class="card-footer">
                        <span>Margin: ${report.profitMargin}%</span>
                    </div>
                </div>
            </div>
        `;
    }
}

// ==================== SETTINGS PAGE ====================

function initSettings() {
    loadUserSettings();
}

function loadUserSettings() {
    const user = dataManager.getCurrentUser();
    const userDisplayDiv = document.getElementById('userDisplay');

    if (userDisplayDiv && user) {
        userDisplayDiv.innerHTML = `
            <p><strong>Username:</strong> ${user.username}</p>
            <p><strong>Name:</strong> ${user.name}</p>
            <p><strong>Email:</strong> ${user.email}</p>
        `;
    }
}

// ==================== INITIALIZATION ====================

let shopManager;

document.addEventListener('DOMContentLoaded', async () => {
    // Load theme preference
    ShopManager.loadTheme();

    // Update header date
    const headerDate = document.getElementById('headerDate');
    if (headerDate) {
        const now = new Date();
        headerDate.textContent = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Initialize shop manager
    shopManager = new ShopManager();

    // Restore sidebar state
    const sidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (sidebarCollapsed) {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) sidebar.classList.add('collapsed');
    }

    // Populate product select for sales
    const productSelect = document.getElementById('productSelect');
    if (productSelect) {
        const products = dataManager.getProducts();
        productSelect.innerHTML = `
            <option value="">Select a product</option>
            ${products.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
        `;
    }

    // Populate product select for inventory
    const inventoryProduct = document.getElementById('inventoryProduct');
    if (inventoryProduct) {
        const products = dataManager.getProducts();
        inventoryProduct.innerHTML = `
            <option value="">Select a product</option>
            ${products.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
        `;
    }

    // Navigate to first available page if not on login
    if (!window.location.pathname.includes('login')) {
        const firstLink = document.querySelector('.nav-link');
        if (firstLink && firstLink.dataset.page) {
            shopManager.navigateTo(firstLink.dataset.page);
        }
    }
});
