
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

export default function PaymentSuccess(){
  const loc = useLocation();
  const navigate = useNavigate();
  const state = loc.state || {};
  const appt = state.appointment;

  useEffect(()=>{
    if(!appt){
      // no appointment info, redirect to dashboard
      setTimeout(()=> navigate('/my-appointments'), 1200);
    }
  },[]);

  if(!appt) return (
    <div className="p-6 text-center">
      <div>Redirecting...</div>
    </div>
  );

  return (
    <div className="p-6 max-w-md mx-auto text-center">
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-block p-6 bg-white rounded shadow">
        <FiCheckCircle className="text-green-500" size={64} />
        <h2 className="text-2xl font-bold mt-4">Payment Successful</h2>
        <p className="mt-2">Your appointment is booked.</p>
        <div className="mt-4 text-left">
          <div><strong>Doctor:</strong> {appt.doctor?.name || appt.doctor}</div>
          <div><strong>Date:</strong> {new Date(appt.date).toLocaleString()}</div>
          <div><strong>Slot:</strong> {appt.slot}</div>
          <div><strong>Amount:</strong> ₹{(appt.amount/100).toFixed(2)}</div>
        </div>
        <div className="mt-4">
          <button onClick={()=> navigate('/my-appointments')} className="bg-indigo-600 text-white px-4 py-2 rounded">Go to My Appointments</button>
        </div>
      </motion.div>
    </div>
  );
}
