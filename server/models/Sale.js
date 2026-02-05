/**
 * Sale Model
 * Schema for tracking sales transactions with profit/loss calculations
 */

const mongoose = require('mongoose');

const saleItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  productName: String,
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [1, 'Quantity must be at least 1'],
  },
  costPrice: Number,
  sellingPrice: Number,
  itemTotal: Number, // quantity * sellingPrice
  itemCost: Number, // quantity * costPrice
  itemProfit: Number, // itemTotal - itemCost
});

const saleSchema = new mongoose.Schema(
  {
    // Sale Information
    saleNumber: {
      type: String,
      unique: true,
      required: true,
    },

    items: [saleItemSchema],

    // Pricing Breakdown
    subtotal: {
      type: Number,
      default: 0,
      min: [0, 'Subtotal cannot be negative'],
    },

    discount: {
      type: Number,
      default: 0,
      min: [0, 'Discount cannot be negative'],
    },

    discountPercentage: {
      type: Number,
      default: 0,
      min: [0, 'Discount percentage cannot be negative'],
      max: [100, 'Discount percentage cannot exceed 100'],
    },

    tax: {
      type: Number,
      default: 0,
      min: [0, 'Tax cannot be negative'],
    },

    taxPercentage: {
      type: Number,
      default: 0,
      min: [0, 'Tax percentage cannot be negative'],
    },

    total: {
      type: Number,
      required: [true, 'Total is required'],
      min: [0, 'Total cannot be negative'],
    },

    // Profit and Loss Calculation
    totalCost: {
      type: Number,
      default: 0,
    },

    profit: {
      type: Number,
      default: 0,
    },

    profitPercentage: {
      type: Number,
      default: 0,
    },

    paymentMethod: {
      type: String,
      enum: {
        values: ['cash', 'card', 'check', 'online', 'other'],
        message: 'Please select a valid payment method',
      },
      default: 'cash',
    },

    // Customer Information (optional for internal use)
    customerName: {
      type: String,
      trim: true,
      maxlength: [100, 'Customer name cannot exceed 100 characters'],
    },

    customerPhone: {
      type: String,
      trim: true,
    },

    // Sale Staff
    soldBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },

    // Status
    status: {
      type: String,
      enum: {
        values: ['completed', 'pending', 'cancelled', 'returned'],
        message: 'Invalid sale status',
      },
      default: 'completed',
    },

    // Timestamps
    saleDate: {
      type: Date,
      default: Date.now,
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

// Generate Sale Number before saving
saleSchema.pre('save', async function (next) {
  if (!this.saleNumber) {
    const count = await this.constructor.countDocuments();
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    this.saleNumber = `SALE-${dateStr}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

// Calculate profit/loss and other totals
saleSchema.methods.calculateTotals = function () {
  // Calculate item totals
  this.items.forEach((item) => {
    item.itemTotal = item.quantity * item.sellingPrice;
    item.itemCost = item.quantity * item.costPrice;
    item.itemProfit = item.itemTotal - item.itemCost;
  });

  // Calculate subtotal (sum of all item totals)
  this.subtotal = this.items.reduce((sum, item) => sum + item.itemTotal, 0);

  // Calculate total cost
  this.totalCost = this.items.reduce((sum, item) => sum + item.itemCost, 0);

  // Apply discount if specified
  let discountAmount = this.discount;
  if (this.discountPercentage > 0) {
    discountAmount = (this.subtotal * this.discountPercentage) / 100;
  }

  // Calculate tax
  let taxAmount = this.tax;
  if (this.taxPercentage > 0) {
    taxAmount = ((this.subtotal - discountAmount) * this.taxPercentage) / 100;
  }

  // Calculate final total
  this.total = this.subtotal - discountAmount + taxAmount;

  // Calculate profit
  this.profit = this.total - this.totalCost;

  // Calculate profit percentage
  if (this.totalCost > 0) {
    this.profitPercentage = (this.profit / this.totalCost) * 100;
  } else {
    this.profitPercentage = 0;
  }

  return this;
};

// Index for frequently queried fields
saleSchema.index({ saleDate: -1 });
saleSchema.index({ status: 1 });
saleSchema.index({ soldBy: 1 });
saleSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Sale', saleSchema);
