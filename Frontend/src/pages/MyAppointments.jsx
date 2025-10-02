import { useEffect, useState } from 'react';
import api from '../api';

export default function MyAppointments(){
  const [appts, setAppts] = useState([]);
  useEffect(()=>{
    async function load(){
      const token = localStorage.getItem('token');
      const res = await api.get('/api/appointments/my', { headers: { Authorization: `Bearer ${token}` }});
      setAppts(res.data);
    }
    load();
  },[]);
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">My Appointments</h1>
      <ul>
        {appts.map(a=>(
          <li key={a._id} className="border p-3 mb-2">
            <div><strong>Doctor:</strong> {a.doctor?.name}</div>
            <div><strong>Date:</strong> {new Date(a.date).toLocaleString()}</div>
            <div><strong>Slot:</strong> {a.slot}</div>
            <div><strong>Status:</strong> {a.status}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
