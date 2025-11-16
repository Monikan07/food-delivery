const CustomerOrder = require('../models/CustomerOrder');

// Create a new customer order from checkout/payment
exports.createCustomerOrder = async (req, res) => {
  try {
    const { items, total, paymentMethod, paymentStatus, address, customerName, customerPhone } = req.body || {};

    if (!Array.isArray(items) || !items.length) {
      return res.status(400).json({ msg: 'No items provided for order.' });
    }
    if (total === undefined || total === null || isNaN(Number(total))) {
      return res.status(400).json({ msg: 'Valid total amount is required.' });
    }
    if (!paymentMethod) {
      return res.status(400).json({ msg: 'Payment method is required.' });
    }
    if (!paymentStatus) {
      return res.status(400).json({ msg: 'Payment status is required.' });
    }

    const order = await CustomerOrder.create({
      items,
      total,
      paymentMethod,
      paymentStatus,
      address: address || '',
      customerName: customerName || '',
      customerPhone: customerPhone || '',
    });

    return res.status(201).json(order);
  } catch (err) {
    console.error('Error creating customer order:', err.message || err);
    return res.status(500).json({ msg: 'Server error while creating customer order.' });
  }
};

// Simple list endpoint for debugging/owner view if needed
exports.getAllCustomerOrders = async (req, res) => {
  try {
    const orders = await CustomerOrder.find().sort({ createdAt: -1 });
    return res.json(orders);
  } catch (err) {
    console.error('Error fetching customer orders:', err.message || err);
    return res.status(500).json({ msg: 'Server error while fetching customer orders.' });
  }
};

// Update status of a customer order (for restaurant workflow)
exports.updateCustomerOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    if (!status) {
      return res.status(400).json({ msg: 'Status is required.' });
    }

    const order = await CustomerOrder.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ msg: 'Order not found.' });
    }

    return res.json(order);
  } catch (err) {
    console.error('Error updating customer order status:', err.message || err);
    return res.status(500).json({ msg: 'Server error while updating order status.' });
  }
};
