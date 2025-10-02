// src/components/patient/ReportCard.jsx
import { useState } from "react";

function ReportCard({ reportName, date, status, id }) {
  const [downloading, setDownloading] = useState(false);

  // ✅ Handle file download
  const handleDownload = async () => {
    try {
      setDownloading(true);

      const response = await fetch(`http://localhost:5000/api/reports/${id}/download`, {
        method: "GET",
      });

      if (!response.ok) throw new Error("Failed to download report");

      // Convert response to blob
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      // Create link and trigger download
      const link = document.createElement("a");
      link.href = url;
      link.download = `${reportName}.pdf`; // filename
      document.body.appendChild(link);
      link.click();
      link.remove();

      // Cleanup
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading report:", error);
      alert("Failed to download report. Try again later.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="p-4 border rounded shadow bg-white">
      <h3 className="font-bold">{reportName}</h3>
      <p className="text-gray-600 text-sm">Date: {date}</p>
      <p className="mt-1">
        Status:{" "}
        <span
          className={
            status === "Completed"
              ? "text-green-600 font-semibold"
              : "text-yellow-500 font-semibold"
          }
        >
          {status}
        </span>
      </p>

      {status === "Completed" && (
        <button
          onClick={handleDownload}
          disabled={downloading}
          className={`px-4 py-2 rounded mt-3 text-white font-semibold transition ${
            downloading
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {downloading ? "Downloading..." : "Download"}
        </button>
      )}
    </div>
  );
}

export default ReportCard;
