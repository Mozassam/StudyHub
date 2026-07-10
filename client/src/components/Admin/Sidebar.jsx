import {
  LayoutDashboard,
  Users,
  Armchair,
  CreditCard,
  IndianRupee,
  Bell,
  LogOut,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold text-blue-400 mb-10">
        StudyHub Admin
      </h1>

      <nav className="space-y-5">
        <button className="flex items-center gap-3 hover:text-blue-400">
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button className="flex items-center gap-3 hover:text-blue-400">
          <Users size={20} />
          Students
        </button>

        <button className="flex items-center gap-3 hover:text-blue-400">
          <Armchair size={20} />
          Seats
        </button>

        <button className="flex items-center gap-3 hover:text-blue-400">
          <CreditCard size={20} />
          Memberships
        </button>

        <button className="flex items-center gap-3 hover:text-blue-400">
          <IndianRupee size={20} />
          Payments
        </button>

        <button className="flex items-center gap-3 hover:text-blue-400">
          <Bell size={20} />
          Announcements
        </button>

        <button className="flex items-center gap-3 text-red-400 hover:text-red-300">
          <LogOut size={20} />
          Logout
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;