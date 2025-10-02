const Report = require('../models/Report');
const Order = require('../models/Order');
const path = require('path');
const fs = require('fs');

exports.uploadReport = async (req, res) => {
  try {
    const { orderId } = req.body;
    if(!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const fileUrl = req.file.path || req.file.location || req.file.secure_url;
    const report = await Report.create({
      order: orderId,
      uploadedBy: req.user._id,
      fileUrl,
      filename: req.file.originalname
    });
    await Order.findByIdAndUpdate(orderId, { status: 'Completed' });
    res.json(report);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Upload failed' });
  }
};

exports.downloadReport = async (req, res) => {
  try {
    const { id } = req.params;
    const report = await Report.findById(id);
    if(!report) return res.status(404).json({ message: 'Report not found' });
    // If fileUrl is cloudinary url redirect to it
    return res.json({ url: report.fileUrl, filename: report.filename });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Download failed' });
  }
};
