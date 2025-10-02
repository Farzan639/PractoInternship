const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tests: [{ test: { type: mongoose.Schema.Types.ObjectId, ref: 'Test' }, price: Number }],
  prescription: { type: mongoose.Schema.Types.ObjectId, ref: 'Prescription' },
  amount: Number,
  currency: { type: String, default: 'INR' },
  status: { type: String, enum: ['Pending','In Process','Completed'], default: 'Pending' },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String
}, { timestamps: true });
module.exports = mongoose.model('Order', orderSchema);
