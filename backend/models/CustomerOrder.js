const mongoose = require('mongoose');

const CustomerOrderSchema = new mongoose.Schema(
  {
    items: {
      type: Array,
      default: [],
    },
    total: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      required: true,
    },
    paymentStatus: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: [
        'Pending',
        'Preparing',
        'Prepared',
        'Picked up',
        'Out for Delivery',
        'Delivered',
        'Out of Stock',
        'Cancelled',
      ],
      default: 'Pending',
    },
    address: {
      type: String,
      default: '',
    },
    customerName: {
      type: String,
      default: '',
    },
    customerPhone: {
      type: String,
      default: '',
    },
    deliveryPartnerName: {
      type: String,
      default: '',
    },
    deliveryPartnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CustomerOrder', CustomerOrderSchema);
