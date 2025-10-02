function UploadPrescriptionForm() {
  return (
    <div className="bg-white p-6 rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Upload Prescription</h2>
      <input type="file" className="w-full p-2 mb-4 border rounded" />
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Submit
      </button>
    </div>
  );
}

export default UploadPrescriptionForm;
