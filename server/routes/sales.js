/**
 * Sales Routes
 * /api/sales/*
 */

const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');
const { auth, staffOnly, adminOnly } = require('../middleware/auth');
const { validateCreateSale, validateObjectId, validatePagination, validateDateRange } = require('../middleware/validation');

/**
 * Public routes (with auth)
 */
router.get('/', auth, validatePagination, validateDateRange, saleController.getAllSales);
router.get('/:id', auth, validateObjectId, saleController.getSaleById);

/**
 * Protected routes - Staff only (create, cancel sales)
 */
router.post('/', auth, staffOnly, validateCreateSale, saleController.createSale);
router.patch('/:id/cancel', auth, staffOnly, validateObjectId, saleController.cancelSale);

/**
 * Reports - Admin only
 */
router.get('/report/daily', auth, adminOnly, saleController.getDailySalesReport);
router.get('/report/monthly', auth, adminOnly, saleController.getMonthlySalesReport);
router.get('/report/payment-methods', auth, adminOnly, validateDateRange, saleController.getPaymentMethodSummary);
router.get('/report/profit-loss', auth, adminOnly, validateDateRange, saleController.getProfitLossSummary);

module.exports = router;
