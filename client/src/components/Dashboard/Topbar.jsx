import { Bell } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Topbar() {
  const { user } = useAuth();

  return (
    <header className="bg-white shadow-md rounded-xl p-6 flex justify-between items-center">

      <div>
        <h2 className="text-3xl font-bold">
          Welcome, {user?.fullName} 👋
        </h2>

        <p className="text-gray-500">
          Have a productive study session.
        </p>
      </div>

      <Bell size={28} className="text-blue-600" />

    </header>
  );
}

export default Topbar;