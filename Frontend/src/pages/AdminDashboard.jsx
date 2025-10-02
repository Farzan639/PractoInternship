// src/pages/AdminDashboard.jsx
import UserManagementTable from "../components/admin/UserManagementTable";
import OrderOverviewTable from "../components/admin/OrderOverviewTable";
import SystemAnalytics from "../components/admin/SystemAnalytics";

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <UserManagementTable />
      <OrderOverviewTable />
      <SystemAnalytics />
    </div>
  );
}

export default AdminDashboard;
