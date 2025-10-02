
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { createOrder, verifyAndCreateAppointment } = require('../controllers/razorpayController');

router.post('/create-order', protect, createOrder);
router.post('/verify', protect, verifyAndCreateAppointment);

module.exports = router;
