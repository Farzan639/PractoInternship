// src/components/lab/UploadReportForm.jsx

function UploadReportForm() {
  return (
    <div className="bg-white p-6 rounded shadow-md mt-6">
      <h2 className="text-xl font-bold mb-4">Upload Patient Report</h2>
      <input
        type="file"
        className="w-full p-2 mb-4 border rounded"
      />
      <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Upload
      </button>
    </div>
  );
}

export default UploadReportForm;
