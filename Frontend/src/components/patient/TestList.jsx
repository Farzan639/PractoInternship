// src/components/patient/TestList.jsx
import { Link } from "react-router-dom";

function TestList() {
  return (
    <div className="bg-white p-6 rounded shadow-md mt-6">
      <h2 className="text-xl font-bold mb-4">Available Tests</h2>
      <ul className="space-y-2">
        <li><input type="checkbox" /> CBC</li>
        <li><input type="checkbox" /> Sugar Test</li>
        <li><input type="checkbox" /> Lipid Profile</li>
      </ul>
      <Link
        to="/payment"
        className="inline-block mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Proceed to Payment
      </Link>
    </div>
  );
}

export default TestList;
