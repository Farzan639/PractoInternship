
import { useState, useEffect } from 'react';
import api from '../api';
import { useParams, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { motion } from 'framer-motion';

const SLOT_OPTIONS = [
  "09:00-09:30","09:30-10:00","10:00-10:30","10:30-11:00",
  "11:00-11:30","11:30-12:00","14:00-14:30","14:30-15:00",
  "15:00-15:30","15:30-16:00","16:00-16:30","16:30-17:00"
];

export default function BookAppointment(){
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setHours(0,0,0,0);
    return d;
  });
  const [slot, setSlot] = useState('');
  const [unavailable, setUnavailable] = useState([]);
  const navigate = useNavigate();

  useEffect(()=>{
    async function load(){
      const res = await api.get('/api/appointments/doctors');
      const d = res.data.find(x=>x._id===id);
      setDoctor(d);
      // fetch existing appointments for this doctor and date
      await fetchUnavailable(date);
    }
    load();
    // eslint-disable-next-line
  },[id]);

  async function fetchUnavailable(selectedDate){
    try{
      const token = localStorage.getItem('token');
      // backend doesn't have endpoint for slots; fetch doctor's appointments and filter
      const res = await api.get('/api/appointments/doctor', { headers: { Authorization: `Bearer ${token}` } });
      const appts = res.data || [];
      const dayStart = new Date(selectedDate); dayStart.setHours(0,0,0,0);
      const dayEnd = new Date(selectedDate); dayEnd.setHours(23,59,59,999);
      const taken = appts.filter(a => {
        const ad = new Date(a.date);
        return ad >= dayStart && ad <= dayEnd;
      }).map(a => a.slot);
      setUnavailable(taken);
    }catch(err){
      console.warn('Could not fetch doctor appointments', err.message || err);
      setUnavailable([]);
    }
  }

  const onDateChange = (d) => {
    // prevent past dates
    const today = new Date(); today.setHours(0,0,0,0);
    if (d < today) return;
    setDate(d);
    fetchUnavailable(d);
    setSlot('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!slot){ alert('Please select a slot'); return; }
    // navigate to confirm & pay page with amount (₹500)
    navigate('/confirm', { state: { doctorId: id, doctorName: doctor?.name, date: date.toISOString(), slot, amount: 50000 } });
  };

  if(!doctor) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Book Appointment with {doctor.name}</h2>

      <div className="bg-white shadow rounded p-4 mb-4">
        <label className="block mb-2 font-medium">Choose date</label>
        <DatePicker
          selected={date}
          onChange={onDateChange}
          minDate={new Date()}
          inline
        />
      </div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-white shadow rounded p-4">
        <h3 className="font-semibold mb-3">Available slots</h3>
        <div className="grid grid-cols-3 gap-3">
          {SLOT_OPTIONS.map(s => {
            const isTaken = unavailable.includes(s);
            const selected = slot === s;
            return (
              <button
                key={s}
                onClick={() => !isTaken && setSlot(s)}
                disabled={isTaken}
                className={`p-2 rounded border ${isTaken ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : selected ? 'bg-indigo-600 text-white' : 'hover:bg-indigo-50'}`}
              >
                <div className="text-sm">{s}</div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex justify-end">
          <button onClick={handleSubmit} className="bg-green-600 text-white px-4 py-2 rounded">Proceed to Pay</button>
        </div>
      </motion.div>
    </div>
  );
}
