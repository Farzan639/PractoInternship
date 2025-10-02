// src/pages/Reports.jsx
import { useEffect, useState } from "react";
import ReportCard from "../components/patient/ReportCard";

function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReports() {
      try {
        // ⚡ Replace this with API call later
        const data = [
          { id: 1, name: "CBC Report", date: "2025-09-01", status: "Completed" },
          { id: 2, name: "Sugar Test Report", date: "2025-09-05", status: "Pending" },
          { id: 3, name: "Lipid Profile Report", date: "2025-09-07", status: "Completed" },
        ];

        // simulate network delay
        setTimeout(() => {
          setReports(data);
          setLoading(false);
        }, 1200);
      } catch (error) {
        console.error("Error fetching reports:", error);
        setLoading(false);
      }
    }

    fetchReports();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold mb-4">My Reports</h1>

      {loading ? (
        <p className="text-gray-600">Fetching reports...</p>
      ) : reports.length === 0 ? (
        <p className="text-gray-600">No reports available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reports.map((report) => (
            <ReportCard
              key={report.id}
              id={report.id}
              reportName={report.name}
              date={report.date}
              status={report.status}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Reports;
