const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fileUrl: String,
  filename: String
}, { timestamps: true });

module.exports = mongoose.model('Prescription', prescriptionSchema);
