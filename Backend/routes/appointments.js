const express = require('express');
const router = express.Router();
const { protect, authorizeRoles } = require('../middleware/auth');
const { createAppointment, getMyAppointments, getDoctorAppointments, getAllAppointments } = require('../controllers/appointmentController');
const User = require('../models/User');

// public: list doctors
router.get('/doctors', async (req,res) => {
  const docs = await User.find({ role: 'doctor' }).select('name email');
  res.json(docs);
});

router.post('/', protect, createAppointment);
router.get('/my', protect, getMyAppointments);
router.get('/doctor', protect, getDoctorAppointments);
router.get('/', protect, authorizeRoles('admin'), getAllAppointments);

module.exports = router;
