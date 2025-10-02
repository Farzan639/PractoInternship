// src/components/lab/TestRequestsTable.jsx

function TestRequestsTable() {
  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Pending Test Requests</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 text-left">Patient</th>
            <th className="p-3 text-left">Test</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td className="p-3">John Doe</td>
            <td className="p-3">CBC</td>
            <td className="p-3 text-yellow-500 font-semibold">Pending</td>
          </tr>
          <tr className="border-t">
            <td className="p-3">Jane Smith</td>
            <td className="p-3">Sugar Test</td>
            <td className="p-3 text-green-600 font-semibold">Completed</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default TestRequestsTable;
