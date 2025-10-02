import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 text-white hidden md:block">
      <div className="p-4 font-bold text-lg border-b border-gray-700">Menu</div>
      <nav className="flex flex-col p-4 space-y-3">
        <Link to="/dashboard" className="hover:text-yellow-400">Dashboard</Link>
        <Link to="/upload" className="hover:text-yellow-400">Upload Prescription</Link>
        <Link to="/reports" className="hover:text-yellow-400">Reports</Link>
        <Link to="/lab" className="hover:text-yellow-400">Lab Dashboard</Link>
        <Link to="/admin" className="hover:text-yellow-400">Admin Dashboard</Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
