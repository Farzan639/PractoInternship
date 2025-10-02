import { useState } from "react";
import api from '../api';

export default function Upload() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first");
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post("/api/prescriptions/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });

      alert("Upload successful!");
      console.log(res.data);
    } catch (err) {
      alert("Upload failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Upload Prescription</h2>
        <input type="file" onChange={handleFileChange} className="mb-3" />
        <button
          onClick={handleUpload}
          className="bg-purple-500 text-white w-full p-2 rounded"
        >
          Upload
        </button>
      </div>
    </div>
  );
}
