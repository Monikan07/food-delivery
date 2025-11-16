const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    password: { type: String, required: true },
    // Role is critical for authentication and authorization
    role: { 
        type: String, 
        enum: ['customer', 'restaurantOwner', 'deliveryPartner'], 
        default: 'customer' 
    },
    // Specific field for Restaurant Owners
    restaurantName: { type: String }, 
    // Specific field for Delivery Partners
    isAvailable: { type: Boolean, default: false }, 
    // OTP / email verification fields
    isVerified: { type: Boolean, default: false },
    otpCode: { type: String },
    otpExpiresAt: { type: Date },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);