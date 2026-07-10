import { useEffect, useState } from "react";
import Sidebar from "../../components/Admin/Sidebar";
import Topbar from "../../components/Admin/Topbar";
import StatCard from "../../components/Admin/StatCard";
import { getDashboardStats } from "../../services/dashboardService";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalSeats: 0,
    occupiedSeats: 0,
    availableSeats: 0,
    occupancyRate: 0,
  });

  const fetchDashboardStats = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Failed to load dashboard stats:", error);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-8">
        <Topbar />

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-8">
          <StatCard
            title="Total Students"
            value={stats.totalStudents}
            color="text-blue-600"
          />

          <StatCard
            title="Total Seats"
            value={stats.totalSeats}
            color="text-indigo-600"
          />

          <StatCard
            title="Occupied Seats"
            value={stats.occupiedSeats}
            color="text-green-600"
          />

          <StatCard
            title="Available Seats"
            value={stats.availableSeats}
            color="text-orange-500"
          />

          <StatCard
            title="Occupancy"
            value={`${stats.occupancyRate}%`}
            color="text-purple-600"
          />
        </div>

        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">
            Welcome Admin 👋
          </h2>

          <p className="text-gray-600">
            This dashboard helps you manage students, seats, memberships,
            payments, and announcements.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;