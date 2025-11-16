const Order = require('../models/Order');

// Define a separate status array for cancellation states
const CANCELLATION_STATUS = 'Cancelled by User';

// --- 1. Get All Orders for the Restaurant (Existing) ---
exports.getRestaurantOrders = async (req, res) => {
    // The 'auth' middleware ensures req.user.userId is available
    const restaurantId = req.user.userId;

    try {
        // Find all orders associated with the restaurant's ID, including canceled ones
        const orders = await Order.find({ restaurantId }).sort({ createdAt: -1 });
        
        res.json(orders);
    } catch (err) {
        res.status(500).send('Server error');
    }
};

// --- 2. Update Order Status (Owner) (Existing, modified) ---
exports.updateOrderStatus = async (req, res) => {
    const { status } = req.body; 
    const validStatuses = ['Ready for Preparation', 'Preparing', 'Prepared', 'Ready for Delivery'];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({ msg: 'Invalid status update.' });
    }

    try {
        const order = await Order.findOneAndUpdate(
            { _id: req.params.id, restaurantId: req.user.userId },
            { status },
            { new: true }
        );

        if (!order) return res.status(404).json({ msg: 'Order not found or unauthorized' });
        
        res.json(order);
    } catch (err) {
        res.status(500).send('Server error');
    }
};


// --- 3. Cancel Order (Customer-Facing Logic) ---
// This function assumes the user is authenticated and the order ID is passed in the URL.
exports.cancelOrder = async (req, res) => {
    // The 'auth' middleware ensures req.user._id is the customer's ID
    const customerId = req.user._id; 
    const orderId = req.params.id;

    try {
        // Find the order by its ID AND the customer ID to ensure only the customer can cancel their order.
        // You might also add logic here to prevent cancellation if the order is already 'Prepared' or 'Ready for Delivery'.
        const order = await Order.findOneAndUpdate(
            { 
                _id: orderId, 
                user: customerId, // Assuming your Order model links back to the customer via the 'user' field
                status: { $nin: ['Prepared', 'Ready for Delivery', CANCELLATION_STATUS] } // Prevent canceling already processed/cancelled orders
            },
            { status: CANCELLATION_STATUS },
            { new: true }
        );

        if (!order) {
            // This handles unauthorized attempts, not found orders, or attempts to cancel a restricted status
            return res.status(403).json({ msg: 'Order cannot be cancelled or was not found.' });
        }
        
        res.json(order);

    } catch (err) {
        res.status(500).send('Server error');
    }
};