import { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  useEffect(()=>{
    async function load(){ 
      const res = await api.get('/api/appointments/doctors');
      setDoctors(res.data);
    }
    load();
  },[]);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Doctors</h1>
      <ul>
        {doctors.map(d=>(
          <li key={d._id} className="border p-3 mb-2">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{d.name}</div>
                <div className="text-sm">{d.email}</div>
              </div>
              <div>
                <Link to={`/book/${d._id}`} className="bg-blue-500 text-white px-3 py-1 rounded">Book</Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
