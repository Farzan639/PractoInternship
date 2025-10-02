const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { uploadReport, downloadReport } = require('../controllers/reportController');
const { upload } = require('../utils/cloudinary');

router.post('/upload', protect, require('../utils/cloudinary').upload.single('file'), uploadReport);
router.get('/:id/download', protect, downloadReport);

module.exports = router;
