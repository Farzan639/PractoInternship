const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { upload } = require('../utils/cloudinary');
const { uploadPrescription } = require('../controllers/prescriptionController');

router.post('/upload', protect, upload.single('file'), uploadPrescription);

module.exports = router;
