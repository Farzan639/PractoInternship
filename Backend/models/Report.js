const mongoose = require('mongoose');
const reportSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fileUrl: { type: String, required: true },
  filename: String,
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Report', reportSchema);
