const Appointment = require('../models/Appointment');
const User = require('../models/User');

exports.createAppointment = async (req,res) => {
  try {
    const { doctorId, date, slot } = req.body;
    const doctor = await User.findById(doctorId);
    if(!doctor || doctor.role !== 'doctor') return res.status(400).json({message:'Invalid doctor'});
    const appt = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date: new Date(date),
      slot
    });
    res.json(appt);
  } catch(err){ res.status(500).json({message: 'Create failed', error: err.message}); }
};

exports.getMyAppointments = async (req,res) => {
  try{
    const appts = await Appointment.find({ patient: req.user._id }).populate('doctor','name email');
    res.json(appts);
  }catch(err){ res.status(500).json({message:'Fetch failed'}); }
};

exports.getDoctorAppointments = async (req,res) => {
  try{
    const appts = await Appointment.find({ doctor: req.user._id }).populate('patient','name email');
    res.json(appts);
  }catch(err){ res.status(500).json({message:'Fetch failed'}); }
};

exports.getAllAppointments = async (req,res) => {
  try{
    const appts = await Appointment.find().populate('patient doctor','name email role');
    res.json(appts);
  }catch(err){ res.status(500).json({message:'Fetch failed'}); }
};
