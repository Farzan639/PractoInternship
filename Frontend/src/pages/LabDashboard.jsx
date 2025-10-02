// src/pages/LabDashboard.jsx
import { useState } from "react";

function LabDashboard() {
  const [orders, setOrders] = useState([
    { id: 1, patient: "Alice Brown", test: "CBC", status: "Pending" },
    { id: 2, patient: "Michael Lee", test: "Sugar Test", status: "Pending" },
    { id: 3, patient: "John Smith", test: "Lipid Profile", status: "Completed" },
  ]);

  const handleStatusChange = (id) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: "Completed" } : order
      )
    );
  };

  const handleReportUpload = (id, file) => {
    console.log(`Uploading report for Order #${id}:`, file.name);
    // ⚡ Later: send file to backend
    alert(`Report for Order #${id} uploaded successfully!`);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Lab Dashboard</h1>

      <div className="bg-white p-6 rounded shadow-md">
        <h2 className="text-xl font-bold mb-4">Assigned Orders</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">Order ID</th>
              <th className="p-3 text-left">Patient</th>
              <th className="p-3 text-left">Test</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Upload Report</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-3">#{order.id}</td>
                <td className="p-3">{order.patient}</td>
                <td className="p-3">{order.test}</td>
                <td className="p-3">
                  <span
                    className={
                      order.status === "Completed"
                        ? "text-green-600 font-semibold"
                        : "text-yellow-500 font-semibold"
                    }
                  >
                    {order.status}
                  </span>
                </td>
                <td className="p-3">
                  {order.status === "Pending" ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="file"
                        onChange={(e) =>
                          handleReportUpload(order.id, e.target.files[0])
                        }
                        className="border p-1 rounded"
                      />
                      <button
                        onClick={() => handleStatusChange(order.id)}
                        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                      >
                        Mark Completed
                      </button>
                    </div>
                  ) : (
                    <span className="text-gray-500">Report Uploaded</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LabDashboard;
