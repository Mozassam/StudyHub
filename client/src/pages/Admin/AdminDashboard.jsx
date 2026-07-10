import Sidebar from "../../components/Admin/Sidebar";
import Topbar from "../../components/Admin/Topbar";
import StatCard from "../../components/Admin/StatCard";

function AdminDashboard() {
  return (
    <div className="flex bg-slate-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-8">

        <Topbar />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

          <StatCard
            title="Total Students"
            value="120"
            color="text-blue-600"
          />

          <StatCard
            title="Occupied Seats"
            value="95"
            color="text-green-600"
          />

          <StatCard
            title="Available Seats"
            value="25"
            color="text-orange-500"
          />

          <StatCard
            title="Monthly Revenue"
            value="₹1,20,000"
            color="text-purple-600"
          />

        </div>

        <div className="mt-8 bg-white rounded-xl shadow-md p-6">

          <h2 className="text-2xl font-bold mb-4">
            Welcome Admin 👋
          </h2>

          <p className="text-gray-600">
            This dashboard will help you manage students, seats,
            memberships, payments and announcements.
          </p>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;