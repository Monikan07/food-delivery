const CustomerOrder = require('../models/CustomerOrder');
const User = require('../models/User');

// View Pending Orders (customer orders that are prepared and ready for delivery)
exports.getPendingOrders = async (req, res) => {
  try {
    // Show orders that are Prepared and not yet claimed by any delivery partner
    const orders = await CustomerOrder.find({ status: 'Prepared', deliveryPartnerId: null }).sort({ createdAt: 1 });
    res.json(orders);
  } catch (err) {
    console.error('Error fetching pending delivery orders:', err.message || err);
    res.status(500).send('Server error');
  }
};

// Claim a prepared order for this delivery partner
exports.claimOrder = async (req, res) => {
  const partnerId = req.user.userId;

  try {
    const partner = await User.findById(partnerId).select('name');

    const order = await CustomerOrder.findOneAndUpdate(
      { _id: req.params.id, status: 'Prepared', deliveryPartnerId: null },
      {
        deliveryPartnerId: partnerId,
        deliveryPartnerName: partner ? partner.name || '' : '',
        status: 'Picked up',
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ msg: 'Order not found or already claimed.' });
    }

    res.json(order);
  } catch (err) {
    console.error('Error claiming delivery order:', err.message || err);
    res.status(500).send('Server error');
  }
};

// View orders assigned to the logged-in delivery partner
exports.getMyOrders = async (req, res) => {
  const partnerId = req.user.userId;

  try {
    const orders = await CustomerOrder.find({
      deliveryPartnerId: partnerId,
      status: { $in: ['Picked up', 'Out for Delivery', 'Delivered'] },
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error('Error fetching my delivery orders:', err.message || err);
    res.status(500).send('Server error');
  }
};

// Update Order Status (Picked up -> Out for Delivery -> Delivered)
exports.updateDeliveryStatus = async (req, res) => {
  const partnerId = req.user.userId;
  const { status } = req.body; 

  // For customer orders we allow status to move to Out for Delivery or Delivered
  const validStatuses = ['Out for Delivery', 'Delivered'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ msg: 'Invalid status update for delivery.' });
  }

  try {
    // Find order, ensure it's assigned to THIS partner
    const order = await CustomerOrder.findOne({ _id: req.params.id, deliveryPartnerId: partnerId });

    if (!order) return res.status(404).json({ msg: 'Order not found or unauthorized' });

    order.status = status;

    // If this is a COD order being marked as Delivered, mark payment as done
    if (status === 'Delivered' && order.paymentMethod && order.paymentMethod.toLowerCase() === 'cod') {
      order.paymentStatus = 'Payment done';
    }

    await order.save();

    res.json(order);
  } catch (err) {
    console.error('Error updating delivery status:', err.message || err);
    res.status(500).send('Server error');
  }
};

// Update Availability Status (Online/Offline)
exports.updateAvailabilityStatus = async (req, res) => {
  const partnerId = req.user.userId;
  const { isAvailable } = req.body; 

  try {
    const partner = await User.findByIdAndUpdate(
      partnerId,
      { isAvailable },
      { new: true, select: 'isAvailable' }
    );

    if (!partner) return res.status(404).json({ msg: 'Delivery Partner not found' });

    res.json({ isAvailable: partner.isAvailable });
  } catch (err) {
    res.status(500).send('Server error');
  }
};