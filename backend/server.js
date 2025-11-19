const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors'); 
require('dotenv').config(); 
// Stripe removed; using a simple Razorpay-style mock endpoint for demo payments

const app = express();

// Connect Database
connectDB();

// Init Middleware
app.use(express.json({ extended: false }));
app.use(cors());

// --- Simple Test Route (New) ---
app.get('/', (req, res) => {
    res.send('API Running and Connected!');
});
// ---------------------------------

// --- Razorpay-style mock endpoint (no real gateway; just redirect to orders page) ---
app.post('/api/payments/create-checkout-session', async (req, res) => {
  const { successUrl } = req.body || {};
  const url = successUrl || 'http://localhost:5173/customer-orders';
  // In a real Razorpay integration, you would create an order here and
  // return the Razorpay order_id and key to the frontend.
  return res.json({ id: 'razorpay_mock_order', url });
});

// Define Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/menu', require('./routes/menuRoutes'));
app.use('/api/orders', require('./routes/orderRoutes')); 
app.use('/api/customer-orders', require('./routes/customerOrderRoutes'));
app.use('/api/delivery', require('./routes/deliveryRoutes')); 
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/user', require('./routes/userRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));