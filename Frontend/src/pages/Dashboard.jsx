// src/pages/Dashboard.jsx
import UploadPrescriptionForm from "../components/patient/UploadPrescriptionForm";
import TestList from "../components/patient/TestList";
import OrderCard from "../components/patient/OrderCard";
import ReportCard from "../components/patient/ReportCard";

function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Patient Dashboard</h1>

      {/* Step 1: Upload Prescription */}
      <UploadPrescriptionForm />

      {/* Step 2: Select Tests */}
      <TestList />

      {/* Step 3: My Orders */}
      <div className="bg-white p-6 rounded shadow-md mt-6">
        <h2 className="text-xl font-bold mb-4">My Orders</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <OrderCard testName="CBC" status="Pending" />
          <OrderCard testName="Sugar Test" status="Completed" />
          <OrderCard testName="Lipid Profile" status="Pending" />
        </div>
      </div>

      {/* Step 4: My Reports */}
      <div className="bg-white p-6 rounded shadow-md mt-6">
        <h2 className="text-xl font-bold mb-4">My Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ReportCard reportName="CBC Report" />
          <ReportCard reportName="Sugar Test Report" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
