const CustomerOrder = require('../models/CustomerOrder');
const User = require('../models/User');

// Get admin dashboard stats
// - totalCustomers: count of users with role 'customer'
// - totalOrders: total number of customer orders
// - ordersCleared: orders with status 'Delivered'
// - ordersNeedDelivery: orders that are active and not yet delivered/cancelled/out of stock
// - totalRevenue: sum of "total" for orders that are NOT cancelled (cancelled orders are treated as refunded)
exports.getDashboardStats = async (req, res) => {
  try {
    const [totalCustomers, totalOrders, ordersCleared, ordersNeedDelivery, revenueResult] = await Promise.all([
      User.countDocuments({ role: 'customer' }),
      CustomerOrder.countDocuments({}),
      CustomerOrder.countDocuments({ status: 'Delivered' }),
      CustomerOrder.countDocuments({
        status: {
          $in: [
            'Pending',
            'Preparing',
            'Prepared',
            'Out for Delivery',
            'Picked up',
          ],
        },
      }),
      CustomerOrder.aggregate([
        {
          $match: {
            status: { $ne: 'Cancelled' },
          },
        },
        {
          $group: {
            _id: null,
            revenue: { $sum: '$total' },
          },
        },
      ]),
    ]);

    const totalRevenue = Array.isArray(revenueResult) && revenueResult.length > 0
      ? revenueResult[0].revenue
      : 0;

    return res.json({
      totalCustomers,
      totalOrders,
      ordersCleared,
      ordersNeedDelivery,
      totalRevenue,
    });
  } catch (err) {
    console.error('Error fetching dashboard stats:', err.message || err);
    return res.status(500).json({ msg: 'Server error while fetching dashboard stats.' });
  }
};
