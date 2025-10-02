// src/components/admin/OrderOverviewTable.jsx

function OrderOverviewTable() {
  return (
    <div className="bg-white p-6 rounded shadow-md mt-6">
      <h2 className="text-xl font-bold mb-4">Order Overview</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 text-left">Order ID</th>
            <th className="p-3 text-left">Patient</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="p-3">#201</td>
            <td className="p-3">Alice Brown</td>
            <td className="p-3 text-green-600 font-semibold">Completed</td>
          </tr>
          <tr className="border-t">
            <td className="p-3">#202</td>
            <td className="p-3">Michael Lee</td>
            <td className="p-3 text-yellow-500 font-semibold">Pending</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default OrderOverviewTable;
