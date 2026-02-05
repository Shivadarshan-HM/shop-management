/**
 * Validation Middleware
 * Input validation using express-validator
 */

const { body, param, query, validationResult } = require('express-validator');

/**
 * Handle validation errors
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.param,
        message: err.msg,
      })),
    });
  }
  next();
};

/**
 * Auth validation rules
 */
const validateRegister = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('confirmPassword')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords do not match'),
  body('phone').optional().matches(/^\d{10}$/).withMessage('Phone must be a valid 10-digit number'),
  handleValidationErrors,
];

const validateLogin = [
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors,
];

const validateChangePassword = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
  body('confirmPassword')
    .custom((value, { req }) => value === req.body.newPassword)
    .withMessage('Passwords do not match'),
  handleValidationErrors,
];

const validateUpdateProfile = [
  body('name').optional().trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('phone').optional().matches(/^\d{10}$/).withMessage('Phone must be a valid 10-digit number'),
  body('shopName').optional().trim().isLength({ max: 150 }).withMessage('Shop name cannot exceed 150 characters'),
  handleValidationErrors,
];

/**
 * Product validation rules
 */
const validateCreateProduct = [
  body('name').trim().notEmpty().withMessage('Product name is required').isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('category').notEmpty().withMessage('Category is required'),
  body('costPrice').isFloat({ min: 0 }).withMessage('Cost price must be a valid positive number'),
  body('sellingPrice').isFloat({ min: 0 }).withMessage('Selling price must be a valid positive number'),
  body('brand').optional().trim(),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('warranty').optional().trim(),
  body('supplier').optional().trim(),
  body('sku').optional().trim(),
  handleValidationErrors,
];

const validateUpdateProduct = [
  body('name').optional().trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('costPrice').optional().isFloat({ min: 0 }).withMessage('Cost price must be a valid positive number'),
  body('sellingPrice').optional().isFloat({ min: 0 }).withMessage('Selling price must be a valid positive number'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  handleValidationErrors,
];

const validateUpdateStock = [
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be a positive integer'),
  body('action').isIn(['add', 'subtract']).withMessage('Action must be either "add" or "subtract"'),
  handleValidationErrors,
];

/**
 * Sale validation rules
 */
const validateCreateSale = [
  body('items')
    .isArray({ min: 1 })
    .withMessage('At least one item is required')
    .custom((items) => {
      return items.every((item) => item.productId && item.quantity);
    })
    .withMessage('Each item must have productId and quantity'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('discount').optional().isFloat({ min: 0 }).withMessage('Discount must be a non-negative number'),
  body('discountPercentage')
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage('Discount percentage must be between 0 and 100'),
  body('tax').optional().isFloat({ min: 0 }).withMessage('Tax must be a non-negative number'),
  body('taxPercentage')
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage('Tax percentage must be between 0 and 100'),
  body('paymentMethod').optional().isIn(['cash', 'card', 'check', 'online', 'other']).withMessage('Invalid payment method'),
  handleValidationErrors,
];

/**
 * Parameter validation rules
 */
const validateObjectId = [
  param('id').isMongoId().withMessage('Invalid ID format'),
  handleValidationErrors,
];

/**
 * Query validation rules
 */
const validatePagination = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  handleValidationErrors,
];

const validateDateRange = [
  query('startDate').optional().isISO8601().withMessage('Start date must be valid ISO8601 date'),
  query('endDate').optional().isISO8601().withMessage('End date must be valid ISO8601 date'),
  handleValidationErrors,
];

module.exports = {
  // Auth validators
  validateRegister,
  validateLogin,
  validateChangePassword,
  validateUpdateProfile,

  // Product validators
  validateCreateProduct,
  validateUpdateProduct,
  validateUpdateStock,

  // Sale validators
  validateCreateSale,

  // Parameter validators
  validateObjectId,

  // Query validators
  validatePagination,
  validateDateRange,

  // Utility function
  handleValidationErrors,
};
