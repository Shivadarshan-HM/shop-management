/**
 * Sales Controller
 * Handles sales transactions, profit/loss calculations, and sales history
 */

const Sale = require('../models/Sale');
const Product = require('../models/Product');

/**
 * Create new sale
 * POST /api/sales
 */
exports.createSale = async (req, res, next) => {
  try {
    const { items, discount, discountPercentage, tax, taxPercentage, paymentMethod, customerName, customerPhone, notes } =
      req.body;

    // Validation
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one item',
      });
    }

    // Process each item
    const processedItems = [];
    let hasError = false;
    let errorMessage = '';

    for (const item of items) {
      const product = await Product.findById(item.productId);

      if (!product) {
        hasError = true;
        errorMessage = `Product with ID ${item.productId} not found`;
        break;
      }

      // Check stock availability
      if (product.stock < item.quantity) {
        hasError = true;
        errorMessage = `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`;
        break;
      }

      processedItems.push({
        product: product._id,
        productName: product.name,
        quantity: item.quantity,
        costPrice: product.costPrice,
        sellingPrice: product.sellingPrice,
      });
    }

    if (hasError) {
      return res.status(400).json({
        success: false,
        message: errorMessage,
      });
    }

    // Create sale object
    const sale = new Sale({
      items: processedItems,
      discount: discount || 0,
      discountPercentage: discountPercentage || 0,
      tax: tax || 0,
      taxPercentage: taxPercentage || 0,
      paymentMethod: paymentMethod || 'cash',
      customerName: customerName || 'Walk-in Customer',
      customerPhone: customerPhone || '',
      notes: notes || '',
      soldBy: req.user.id,
    });

    // Calculate totals
    sale.calculateTotals();
    sale.total = sale.total || 0;

    // Save sale
    await sale.save();

    // Update product stock
    for (const item of processedItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    res.status(201).json({
      success: true,
      message: 'Sale created successfully',
      data: sale,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    next(error);
  }
};

/**
 * Get all sales
 * GET /api/sales
 * Query params: page, limit, startDate, endDate, status
 */
exports.getAllSales = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, startDate, endDate, status, sortBy = '-saleDate' } = req.query;

    // Build filter
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (startDate && endDate) {
      filter.saleDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    } else if (startDate) {
      filter.saleDate = { $gte: new Date(startDate) };
    } else if (endDate) {
      filter.saleDate = { $lte: new Date(endDate) };
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Get sales
    const sales = await Sale.find(filter)
      .populate('soldBy', 'name email')
      .populate('items.product', 'name category')
      .sort(sortBy)
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count
    const total = await Sale.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: sales,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get sale by ID
 * GET /api/sales/:id
 */
exports.getSaleById = async (req, res, next) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate('soldBy', 'name email')
      .populate('items.product', 'name category brand');

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: 'Sale not found',
      });
    }

    res.status(200).json({
      success: true,
      data: sale,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid sale ID',
      });
    }
    next(error);
  }
};

/**
 * Cancel sale
 * PATCH /api/sales/:id/cancel
 */
exports.cancelSale = async (req, res, next) => {
  try {
    const sale = await Sale.findById(req.params.id);

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: 'Sale not found',
      });
    }

    if (sale.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'This sale is already cancelled',
      });
    }

    // Restore product stock
    for (const item of sale.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity },
      });
    }

    sale.status = 'cancelled';
    await sale.save();

    res.status(200).json({
      success: true,
      message: 'Sale cancelled successfully',
      data: sale,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid sale ID',
      });
    }
    next(error);
  }
};

/**
 * Get daily sales report
 * GET /api/sales/report/daily
 * Query params: date (YYYY-MM-DD)
 */
exports.getDailySalesReport = async (req, res, next) => {
  try {
    const { date } = req.query;
    const reportDate = date ? new Date(date) : new Date();

    const startOfDay = new Date(reportDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(reportDate);
    endOfDay.setHours(23, 59, 59, 999);

    const sales = await Sale.find({
      saleDate: { $gte: startOfDay, $lte: endOfDay },
      status: { $ne: 'cancelled' },
    });

    const totalSales = sales.length;
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalCost = sales.reduce((sum, sale) => sum + sale.totalCost, 0);
    const totalProfit = sales.reduce((sum, sale) => sum + sale.profit, 0);

    res.status(200).json({
      success: true,
      report: {
        date: reportDate.toISOString().split('T')[0],
        totalSales,
        totalRevenue,
        totalCost,
        totalProfit,
        profitMargin: totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(2) : 0,
        transactions: sales,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get monthly sales report
 * GET /api/sales/report/monthly
 * Query params: year, month (1-12)
 */
exports.getMonthlySalesReport = async (req, res, next) => {
  try {
    const { year, month } = req.query;
    const reportYear = parseInt(year) || new Date().getFullYear();
    const reportMonth = parseInt(month) || new Date().getMonth() + 1;

    const startDate = new Date(reportYear, reportMonth - 1, 1);
    const endDate = new Date(reportYear, reportMonth, 0, 23, 59, 59, 999);

    const sales = await Sale.find({
      saleDate: { $gte: startDate, $lte: endDate },
      status: { $ne: 'cancelled' },
    });

    const totalSales = sales.length;
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalCost = sales.reduce((sum, sale) => sum + sale.totalCost, 0);
    const totalProfit = sales.reduce((sum, sale) => sum + sale.profit, 0);

    res.status(200).json({
      success: true,
      report: {
        period: `${reportYear}-${String(reportMonth).padStart(2, '0')}`,
        totalSales,
        totalRevenue,
        totalCost,
        totalProfit,
        profitMargin: totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(2) : 0,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get payment method summary
 * GET /api/sales/report/payment-methods
 * Query params: startDate, endDate
 */
exports.getPaymentMethodSummary = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    const filter = { status: { $ne: 'cancelled' } };

    if (startDate && endDate) {
      filter.saleDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const sales = await Sale.find(filter);

    const summary = {
      cash: { count: 0, total: 0 },
      card: { count: 0, total: 0 },
      check: { count: 0, total: 0 },
      online: { count: 0, total: 0 },
      other: { count: 0, total: 0 },
    };

    sales.forEach((sale) => {
      const method = sale.paymentMethod;
      summary[method].count += 1;
      summary[method].total += sale.total;
    });

    res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get profit/loss summary
 * GET /api/sales/report/profit-loss
 * Query params: startDate, endDate
 */
exports.getProfitLossSummary = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    const filter = { status: { $ne: 'cancelled' } };

    if (startDate && endDate) {
      filter.saleDate = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const sales = await Sale.find(filter);

    const summary = {
      totalRevenue: 0,
      totalCost: 0,
      totalProfit: 0,
      profitMargin: 0,
      avgOrderValue: 0,
      avgProfit: 0,
    };

    sales.forEach((sale) => {
      summary.totalRevenue += sale.total;
      summary.totalCost += sale.totalCost;
      summary.totalProfit += sale.profit;
    });

    if (sales.length > 0) {
      summary.avgOrderValue = summary.totalRevenue / sales.length;
      summary.avgProfit = summary.totalProfit / sales.length;
    }

    if (summary.totalRevenue > 0) {
      summary.profitMargin = ((summary.totalProfit / summary.totalRevenue) * 100).toFixed(2);
    }

    res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};
