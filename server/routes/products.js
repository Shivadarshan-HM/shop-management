/**
 * Product Routes
 * /api/products/*
 */

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { auth, adminOnly, staffOnly } = require('../middleware/auth');
const { validateCreateProduct, validateUpdateProduct, validateUpdateStock, validateObjectId, validatePagination } = require('../middleware/validation');

/**
 * Public routes (with auth)
 */
router.get('/', auth, validatePagination, productController.getAllProducts);
router.get('/categories/list', auth, productController.getCategories);
router.get('/low-stock/all', auth, productController.getLowStockProducts);
router.get('/:id', auth, validateObjectId, productController.getProductById);

/**
 * Protected routes - Staff and Admin only
 */
router.post('/', auth, staffOnly, validateCreateProduct, productController.createProduct);
router.put('/:id', auth, staffOnly, validateObjectId, validateUpdateProduct, productController.updateProduct);
router.delete('/:id', auth, adminOnly, validateObjectId, productController.deleteProduct);
router.patch('/:id/stock', auth, staffOnly, validateObjectId, validateUpdateStock, productController.updateStock);

module.exports = router;
