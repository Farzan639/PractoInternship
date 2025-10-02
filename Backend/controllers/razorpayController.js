
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Appointment = require('../models/Appointment');

const razorpayInstance = () => {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_xxx',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_secret'
  });
};

// Create order
exports.createOrder = async (req, res) => {
  try {
    const { amount } = req.body; // amount in paise (integer)
    if (!amount || amount <= 0) return res.status(400).json({ message: 'Invalid amount' });
    const rz = razorpayInstance();
    const options = {
      amount: amount,
      currency: "INR",
      receipt: "rcpt_" + Date.now(),
      payment_capture: 1
    };
    const order = await rz.orders.create(options);
    res.json(order);
  } catch (err) {
    console.error('createOrder error', err);
    res.status(500).json({ message: 'Order creation failed', error: err.message });
  }
};

// Verify signature and create appointment as paid
exports.verifyAndCreateAppointment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, doctorId, date, slot, amount } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: 'Missing razorpay fields' });
    }
    const secret = process.env.RAZORPAY_KEY_SECRET || 'rzp_test_secret';
    const generated_signature = crypto.createHmac('sha256', secret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest('hex');
    if (generated_signature !== razorpay_signature) {
      return res.status(400).json({ message: 'Signature verification failed' });
    }

    // prevent overlapping bookings for same doctor/date/slot
    const existing = await Appointment.findOne({ doctor: doctorId, date: new Date(date), slot, status: 'scheduled' });
    if (existing) {
      return res.status(400).json({ message: 'Slot already taken, please choose another.' });
    }

    // create appointment with paid = true
    const appt = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date: new Date(date),
      slot,
      status: 'scheduled',
      paid: true,
      paymentId: razorpay_payment_id,
      amount: amount || undefined
    });
    res.json({ message: 'Payment verified and appointment booked', appointment: appt });
  } catch (err) {
    console.error('verify error', err);
    res.status(500).json({ message: 'Verification failed', error: err.message });
  }
};
