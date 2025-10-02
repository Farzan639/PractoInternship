const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  slot: { type: String }, // e.g., "10:00-10:30"
  status: { type: String, enum: ['scheduled','completed','cancelled'], default: 'scheduled' },
  paid: { type: Boolean, default: false },
  paymentId: { type: String },
  amount: { type: Number } // in paise
  ,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', appointmentSchema);
