const Prescription = require('../models/Prescription');

exports.uploadPrescription = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const fileUrl = req.file.path || req.file.secure_url;
    const prescription = await Prescription.create({
      patient: req.user._id,
      fileUrl,
      filename: req.file.originalname
    });

    res.json(prescription);
  } catch (err) {
    res.status(500).json({ message: 'Upload failed' });
  }
};
