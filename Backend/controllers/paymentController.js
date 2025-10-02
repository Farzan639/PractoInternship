const Razorpay = require('razorpay');
const Order = require('../models/Order');
const crypto = require('crypto');

const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

exports.createRazorpayOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    const options = {
      amount: order.amount,
      currency: order.currency,
      receipt: `receipt_${order._id}`,
      payment_capture: 1
    };
    const rOrder = await instance.orders.create(options);
    order.razorpayOrderId = rOrder.id;
    await order.save();
    res.json({ id: rOrder.id, amount: rOrder.amount, currency: rOrder.currency });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Razorpay order creation failed' });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;
    const generated = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');
    if (generated === razorpay_signature) {
      const order = await Order.findById(orderId);
      order.status = 'Completed';
      order.razorpayPaymentId = razorpay_payment_id;
      order.razorpaySignature = razorpay_signature;
      await order.save();
      return res.json({ success: true });
    } else {
      return res.status(400).json({ success: false, message: 'Invalid signature' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Verification failed' });
  }
};
