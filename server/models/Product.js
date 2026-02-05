/**
 * Product Model
 * Schema for shop products/inventory items
 */

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    // Basic Information
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      minlength: [2, 'Product name must be at least 2 characters'],
      maxlength: [150, 'Product name cannot exceed 150 characters'],
    },

    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true,
      enum: {
        values: ['Electronics', 'Clothing', 'Groceries', 'Home & Kitchen', 'Sports', 'Books', 'Furniture', 'Other'],
        message: 'Please select a valid category',
      },
    },

    brand: {
      type: String,
      trim: true,
      maxlength: [100, 'Brand name cannot exceed 100 characters'],
    },

    // Pricing
    costPrice: {
      type: Number,
      required: [true, 'Cost price is required'],
      min: [0, 'Cost price cannot be negative'],
    },

    sellingPrice: {
      type: Number,
      required: [true, 'Selling price is required'],
      min: [0, 'Selling price cannot be negative'],
    },

    // Stock Management
    stock: {
      type: Number,
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },

    reorderLevel: {
      type: Number,
      default: 10,
      min: [0, 'Reorder level cannot be negative'],
    },

    // Product Details
    warranty: {
      type: String,
      trim: true,
      maxlength: [100, 'Warranty info cannot exceed 100 characters'],
    },

    supplier: {
      type: String,
      trim: true,
      maxlength: [100, 'Supplier name cannot exceed 100 characters'],
    },

    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },

    sku: {
      type: String,
      unique: [true, 'SKU must be unique'],
      sparse: true, // Allow null values but enforce uniqueness on non-null values
      trim: true,
    },

    // Metadata
    status: {
      type: String,
      enum: {
        values: ['active', 'inactive', 'discontinued'],
        message: 'Status must be active, inactive, or discontinued',
      },
      default: 'active',
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },

    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Calculate margin/profit percentage
productSchema.methods.getMarginPercentage = function () {
  if (this.costPrice === 0) return 0;
  return ((this.sellingPrice - this.costPrice) / this.costPrice) * 100;
};

// Check if product is low on stock
productSchema.methods.isLowOnStock = function () {
  return this.stock <= this.reorderLevel;
};

// Index for frequently queried fields
productSchema.index({ category: 1 });
productSchema.index({ status: 1 });
productSchema.index({ name: 'text' }); // For text search

module.exports = mongoose.model('Product', productSchema);
