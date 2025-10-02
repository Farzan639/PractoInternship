
import { useEffect, useState } from 'react';
import api from '../api';
import { useLocation, useNavigate } from 'react-router-dom';

export default function ConfirmAndPay(){
  const loc = useLocation();
  const navigate = useNavigate();
  const state = loc.state || {};
  const { doctorId, doctorName, date, slot, amount } = state;

  useEffect(()=>{
    if(!doctorId || !date || !slot){
      navigate('/doctors');
    }
  },[]);

  const loadRazorpay = (src) => new Promise((res)=>{
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => res(true);
    script.onerror = () => res(false);
    document.body.appendChild(script);
  });

  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    // create order on server
    try {
      const token = localStorage.getItem('token');
      setLoading(true);
      const res = await api.post('/api/razorpay/create-order', { amount }, { headers: { Authorization: `Bearer ${token}` } });
      const order = res.data;
      const ok = await loadRazorpay('https://checkout.razorpay.com/v1/checkout.js');
      if(!ok) { alert('Razorpay SDK failed to load'); return; }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_xxx',
        amount: order.amount,
        currency: order.currency,
        name: 'Practo Demo',
        description: `Consultation with ${doctorName}`,
        order_id: order.id,
        handler: async function (response){
          try {
            // verify on backend and create appointment
            const verifyRes = await api.post('/api/razorpay/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              doctorId, date, slot, amount: order.amount
            }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
            setLoading(false);
            alert('Payment successful and appointment booked!');
            navigate('/payment-success', { state: { appointment: verifyRes.data.appointment } });
          } catch (err) {
            setLoading(false);
            alert('Verification failed: ' + (err.response?.data?.message || err.message));
          }
        },
        prefill: {
          name: '',
          email: ''
        },
        theme: { color: '#3399cc' }
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert('Payment init error: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>

    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Confirm & Pay</h2>
      <div className="border p-4 rounded mb-4">
        <div><strong>Doctor:</strong> {doctorName}</div>
        <div><strong>Date:</strong> {date}</div>
        <div><strong>Slot:</strong> {slot}</div>
        <div><strong>Amount:</strong> ₹{(amount/100).toFixed(2)}</div>
      </div>
      {loading ? (
        <div className="flex items-center space-x-2"><svg className="animate-spin h-6 w-6" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a12 12 0 00-12 12h4z"></path></svg><div>Initializing payment...</div></div>
      ) : (
        <button onClick={handlePay} className="bg-indigo-600 text-white px-4 py-2 rounded">Pay with Razorpay</button>
      ) }
    </div>
    </div>
  );
}
