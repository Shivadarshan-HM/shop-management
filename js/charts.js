/**
 * Shop Management System - Charts Module
 * Handles all chart rendering using Chart.js
 */

class ChartManager {
    constructor() {
        this.charts = {};
    }

    /**
     * Initialize Chart.js library
     */
    static loadChartLibrary() {
        return new Promise((resolve) => {
            if (typeof Chart !== 'undefined') {
                resolve();
            } else {
                const script = document.createElement('script');
                script.src = 'https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js';
                script.onload = resolve;
                document.head.appendChild(script);
            }
        });
    }

    /**
     * Create Sales Chart
     */
    async createSalesChart(canvasId, dataManager, days = 7) {
        await ChartManager.loadChartLibrary();
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const dailyData = dataManager.getDailySalesData(days);

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        this.charts[canvasId] = new Chart(canvas, {
            type: 'line',
            data: {
                labels: dailyData.labels,
                datasets: [
                    {
                        label: 'Daily Sales',
                        data: dailyData.data,
                        borderColor: '#00c896',
                        backgroundColor: 'rgba(0, 200, 150, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#00c896',
                        pointBorderColor: '#00c896',
                        pointRadius: 5,
                        pointHoverRadius: 7,
                        pointBorderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#b0b0b0',
                            font: { size: 14, weight: '600' }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(42, 42, 42, 0.3)' },
                        ticks: { color: '#b0b0b0' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#b0b0b0' }
                    }
                }
            }
        });
    }

    /**
     * Create Revenue Chart
     */
    async createRevenueChart(canvasId, dataManager) {
        await ChartManager.loadChartLibrary();
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const monthSales = dataManager.getMonthSales();
        const categories = {};

        // Group by category
        monthSales.forEach(sale => {
            const products = dataManager.getProducts();
            sale.items.forEach(item => {
                const product = products.find(p => p.id === item.productId);
                if (product) {
                    if (!categories[product.category]) {
                        categories[product.category] = 0;
                    }
                    categories[product.category] += item.price * item.quantity;
                }
            });
        });

        const colors = ['#00c896', '#3b82f6', '#f59e0b', '#ef4444', '#10b981'];

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        this.charts[canvasId] = new Chart(canvas, {
            type: 'doughnut',
            data: {
                labels: Object.keys(categories),
                datasets: [
                    {
                        data: Object.values(categories),
                        backgroundColor: colors,
                        borderColor: '#1f1f1f',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#b0b0b0',
                            font: { size: 12, weight: '600' },
                            padding: 15
                        }
                    }
                }
            }
        });
    }

    /**
     * Create Category-wise Profit Chart
     */
    async createCategoryProfitChart(canvasId, dataManager) {
        await ChartManager.loadChartLibrary();
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const products = dataManager.getProducts();
        const categoryProfits = {};

        products.forEach(product => {
            if (!categoryProfits[product.category]) {
                categoryProfits[product.category] = 0;
            }
            const profit = dataManager.calculateProfit(product);
            categoryProfits[product.category] += profit * product.stock;
        });

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        this.charts[canvasId] = new Chart(canvas, {
            type: 'bar',
            data: {
                labels: Object.keys(categoryProfits),
                datasets: [
                    {
                        label: 'Potential Profit',
                        data: Object.values(categoryProfits),
                        backgroundColor: '#00c896',
                        borderColor: '#00a076',
                        borderWidth: 1,
                        borderRadius: 8
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        labels: {
                            color: '#b0b0b0',
                            font: { size: 12, weight: '600' }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        grid: { color: 'rgba(42, 42, 42, 0.3)' },
                        ticks: { color: '#b0b0b0' }
                    },
                    y: {
                        grid: { display: false },
                        ticks: { color: '#b0b0b0' }
                    }
                }
            }
        });
    }

    /**
     * Create Stock Status Chart
     */
    async createStockChart(canvasId, dataManager) {
        await ChartManager.loadChartLibrary();
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const products = dataManager.getProducts();
        const lowStock = products.filter(p => p.stock < 5);
        const mediumStock = products.filter(p => p.stock >= 5 && p.stock < 15);
        const highStock = products.filter(p => p.stock >= 15);

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        this.charts[canvasId] = new Chart(canvas, {
            type: 'doughnut',
            data: {
                labels: ['Low Stock', 'Medium Stock', 'High Stock'],
                datasets: [
                    {
                        data: [lowStock.length, mediumStock.length, highStock.length],
                        backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
                        borderColor: '#1f1f1f',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#b0b0b0',
                            font: { size: 12, weight: '600' },
                            padding: 15
                        }
                    }
                }
            }
        });
    }

    /**
     * Create Monthly Profit/Loss Chart
     */
    async createMonthlyPLChart(canvasId, dataManager) {
        await ChartManager.loadChartLibrary();
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const months = [];
        const profits = [];

        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
            const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

            months.push(date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }));
            const profit = dataManager.getTotalProfit(firstDay, lastDay);
            profits.push(profit);
        }

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        this.charts[canvasId] = new Chart(canvas, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [
                    {
                        label: 'Monthly Profit',
                        data: profits,
                        backgroundColor: '#00c896',
                        borderColor: '#00a076',
                        borderWidth: 1,
                        borderRadius: 8
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: '#b0b0b0',
                            font: { size: 12, weight: '600' }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(42, 42, 42, 0.3)' },
                        ticks: { color: '#b0b0b0' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#b0b0b0' }
                    }
                }
            }
        });
    }

    /**
     * Create Best Selling Products Chart
     */
    async createBestSellingChart(canvasId, dataManager) {
        await ChartManager.loadChartLibrary();
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const bestSelling = dataManager.getBestSellingProducts(5);
        const labels = bestSelling.map(item => item.product.name);
        const quantities = bestSelling.map(item => item.quantity);

        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        this.charts[canvasId] = new Chart(canvas, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Units Sold',
                        data: quantities,
                        backgroundColor: '#3b82f6',
                        borderColor: '#2563eb',
                        borderWidth: 1,
                        borderRadius: 8
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        labels: {
                            color: '#b0b0b0',
                            font: { size: 12, weight: '600' }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        grid: { color: 'rgba(42, 42, 42, 0.3)' },
                        ticks: { color: '#b0b0b0' }
                    },
                    y: {
                        grid: { display: false },
                        ticks: { color: '#b0b0b0' }
                    }
                }
            }
        });
    }

    /**
     * Destroy all charts
     */
    destroyAll() {
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        this.charts = {};
    }
}

// Create global instance
const chartManager = new ChartManager();
