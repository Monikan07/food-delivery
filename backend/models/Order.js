const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, 
    deliveryPartnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }, 
    items: [
        {
            menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
            quantity: { type: Number, required: true },
        }
    ],
    totalAmount: { type: Number, required: true },
    status: {
        type: String,
        enum: [
            'Pending', 'Ready for Preparation', 'Preparing', 'Prepared', 
            'Ready for Delivery', 'Picked up', 'Out for Delivery', 'Delivered', 'Cancelled'
        ],
        default: 'Pending',
    },
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);