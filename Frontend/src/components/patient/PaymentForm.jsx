// src/components/patient/PaymentForm.jsx
import { useState } from "react";

function PaymentForm() {
  const [loading, setLoading] = useState(false);

  // Load Razorpay script dynamically
  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const displayRazorpay = async () => {
    setLoading(true);

    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
    if (!res) {
      alert("Razorpay SDK failed to load. Check your connection.");
      setLoading(false);
      return;
    }

    // Call backend to create order (you’ll implement later)
    const data = await fetch("http://localhost:5000/api/payment/orders", {
      method: "POST",
    }).then((t) => t.json());

    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", // replace with your Razorpay key
      amount: data.amount.toString(),
      currency: data.currency,
      name: "DiagnoApp",
      description: "Test Payment",
      order_id: data.id, // from backend
      handler: function (response) {
        console.log("Payment success:", response);
        window.location.href = "/payment-success"; // ✅ redirect on success
      },
      prefill: {
        name: "Patient Name",
        email: "patient@example.com",
        contact: "9999999999",
      },
      notes: {
        address: "DiagnoApp HQ",
      },
      theme: {
        color: "#2563eb",
      },
    };

    const paymentObject = new window.Razorpay(options);

    // ✅ Handle failure
    paymentObject.on("payment.failed", function (response) {
      console.error("Payment failed:", response.error);
      window.location.href = "/payment-failed"; // redirect on failure
    });

    paymentObject.open();
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded shadow-md text-center">
      <h2 className="text-xl font-bold mb-4">Proceed to Payment</h2>
      <button
        onClick={displayRazorpay}
        disabled={loading}
        className="bg-green-600 text-white px-6 py-3 rounded font-semibold hover:bg-green-700 transition disabled:opacity-50"
      >
        {loading ? "Processing..." : "Pay with Razorpay"}
      </button>
    </div>
  );
}

export default PaymentForm;
