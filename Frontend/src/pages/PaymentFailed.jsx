// src/pages/PaymentFailed.jsx
import { Link } from "react-router-dom";

function PaymentFailed() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="bg-white p-8 rounded shadow-md text-center max-w-md">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Payment Failed ❌</h1>
        <p className="text-gray-700 mb-6">
          Oops! Something went wrong with your payment. Please try again.
        </p>
        <div className="space-x-4">
          <Link
            to="/payment"
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Retry Payment
          </Link>
          <Link
            to="/dashboard"
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentFailed;
