const express = require('express');
const router = express.Router();
const customerOrderController = require('../controllers/customerOrderController');

// Public for now: orders originate from customer frontend without auth
router.post('/', customerOrderController.createCustomerOrder);
router.get('/', customerOrderController.getAllCustomerOrders);
router.put('/:id/status', customerOrderController.updateCustomerOrderStatus);

module.exports = router;
