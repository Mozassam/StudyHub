import {
  LayoutDashboard,
  User,
  CreditCard,
  Armchair,
  Bell,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">

      <h1 className="text-3xl font-bold text-blue-400 mb-10">
        StudyHub
      </h1>

      <nav className="space-y-5">

        <button className="flex items-center gap-3 hover:text-blue-400">
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button className="flex items-center gap-3 hover:text-blue-400">
          <User size={20} />
          My Profile
        </button>

        <button className="flex items-center gap-3 hover:text-blue-400">
          <Armchair size={20} />
          My Seat
        </button>

        <button className="flex items-center gap-3 hover:text-blue-400">
          <CreditCard size={20} />
          Membership
        </button>

        <button className="flex items-center gap-3 hover:text-blue-400">
          <Bell size={20} />
          Notifications
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-red-400 hover:text-red-300"
        >
          <LogOut size={20} />
          Logout
        </button>

      </nav>

    </aside>
  );
}

export default Sidebar;