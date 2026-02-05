/**
 * Product Controller
 * Handles all product-related operations (CRUD)
 */

const Product = require('../models/Product');

/**
 * Get all products
 * GET /api/products
 * Query params: category, status, page, limit, sort
 */
exports.getAllProducts = async (req, res, next) => {
  try {
    const { category, status, page = 1, limit = 20, sort = '-createdAt', search } = req.query;

    // Build filter object
    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (status && status !== 'all') filter.status = status;

    // Handle text search
    if (search) {
      filter.$text = { $search: search };
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Get products
    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await Product.countDocuments(filter);

    res.status(200).json({
      success: true,
      data: products,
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
 * Get product by ID
 * GET /api/products/:id
 */
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID',
      });
    }
    next(error);
  }
};

/**
 * Create new product
 * POST /api/products
 */
exports.createProduct = async (req, res, next) => {
  try {
    const { name, category, brand, costPrice, sellingPrice, stock, warranty, supplier, sku, description } = req.body;

    // Validation
    if (!name || !category || !costPrice || !sellingPrice) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, category, costPrice, sellingPrice',
      });
    }

    // Validate prices
    if (sellingPrice < costPrice) {
      return res.status(400).json({
        success: false,
        message: 'Selling price cannot be less than cost price',
      });
    }

    // Check if SKU already exists
    if (sku) {
      const existingSKU = await Product.findOne({ sku });
      if (existingSKU) {
        return res.status(409).json({
          success: false,
          message: 'Product with this SKU already exists',
        });
      }
    }

    // Create product
    const product = await Product.create({
      name,
      category,
      brand,
      costPrice,
      sellingPrice,
      stock: stock || 0,
      warranty,
      supplier,
      sku,
      description,
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }

    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: `${Object.keys(error.keyValue)[0]} already exists`,
      });
    }

    next(error);
  }
};

/**
 * Update product
 * PUT /api/products/:id
 */
exports.updateProduct = async (req, res, next) => {
  try {
    const { name, category, brand, costPrice, sellingPrice, stock, warranty, supplier, sku, description, status } = req.body;

    // Find product
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Validate prices if updating them
    if (sellingPrice && costPrice && sellingPrice < costPrice) {
      return res.status(400).json({
        success: false,
        message: 'Selling price cannot be less than cost price',
      });
    }

    // Check if new SKU is unique
    if (sku && sku !== product.sku) {
      const existingSKU = await Product.findOne({ sku });
      if (existingSKU) {
        return res.status(409).json({
          success: false,
          message: 'Another product with this SKU already exists',
        });
      }
    }

    // Update fields
    if (name) product.name = name;
    if (category) product.category = category;
    if (brand) product.brand = brand;
    if (costPrice) product.costPrice = costPrice;
    if (sellingPrice) product.sellingPrice = sellingPrice;
    if (stock !== undefined) product.stock = stock;
    if (warranty) product.warranty = warranty;
    if (supplier) product.supplier = supplier;
    if (sku) product.sku = sku;
    if (description) product.description = description;
    if (status) product.status = status;

    await product.save();

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID',
      });
    }

    next(error);
  }
};

/**
 * Delete product
 * DELETE /api/products/:id
 */
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: product,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID',
      });
    }
    next(error);
  }
};

/**
 * Get low stock products
 * GET /api/products/low-stock/all
 */
exports.getLowStockProducts = async (req, res, next) => {
  try {
    const products = await Product.find({
      $expr: { $lte: ['$stock', '$reorderLevel'] },
    }).sort({ stock: 1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update product stock
 * PATCH /api/products/:id/stock
 */
exports.updateStock = async (req, res, next) => {
  try {
    const { quantity, action } = req.body;

    if (!quantity || !action) {
      return res.status(400).json({
        success: false,
        message: 'Please provide quantity and action (add/subtract)',
      });
    }

    if (action !== 'add' && action !== 'subtract') {
      return res.status(400).json({
        success: false,
        message: 'Action must be either "add" or "subtract"',
      });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    if (action === 'add') {
      product.stock += quantity;
    } else if (action === 'subtract') {
      if (product.stock < quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock. Available: ${product.stock}`,
        });
      }
      product.stock -= quantity;
    }

    await product.save();

    res.status(200).json({
      success: true,
      message: 'Stock updated successfully',
      data: product,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID',
      });
    }
    next(error);
  }
};

/**
 * Get product categories
 * GET /api/products/categories/list
 */
exports.getCategories = async (req, res, next) => {
  try {
    const categories = ['Electronics', 'Clothing', 'Groceries', 'Home & Kitchen', 'Sports', 'Books', 'Furniture', 'Other'];

    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};
