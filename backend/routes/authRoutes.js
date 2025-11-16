const express = require('express');
const router = express.Router();
const { 
    loginUser, 
    registerCustomer, // Added Customer
    registerOwner, 
    registerPartner,
    registerCustomerWithOtp,
    verifyCustomerOtp,
} = require('../controllers/authController');

// --- REGISTRATION ROUTES ---

// @route   POST /api/auth/register/customer
// @desc    Register a new Customer
// @access  Public
router.post('/register/customer', registerCustomer);

// @route   POST /api/auth/register/customer-otp
// @desc    Register a new Customer and send OTP email
// @access  Public
router.post('/register/customer-otp', registerCustomerWithOtp);

// @route   POST /api/auth/verify/customer-otp
// @desc    Verify OTP for customer email
// @access  Public
router.post('/verify/customer-otp', verifyCustomerOtp);

// @route   POST /api/auth/register/owner
// @desc    Register a new Restaurant Owner
// @access  Public
router.post('/register/owner', registerOwner);

// @route   POST /api/auth/register/partner
// @desc    Register a new Delivery Partner
// @access  Public
router.post('/register/partner', registerPartner);

// --- LOGIN ROUTE ---

// @route   POST /api/auth/login
// @desc    Authenticate and get token for any user role
// @access  Public
router.post('/login', loginUser);

module.exports = router;