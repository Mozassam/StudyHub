import { Bell } from "lucide-react";

function Topbar() {
  return (
    <header className="bg-white shadow-md rounded-xl p-6 flex justify-between items-center">
      <div>
        <h2 className="text-3xl font-bold">
          Admin Dashboard
        </h2>

        <p className="text-gray-500">
          Manage your StudyHub efficiently.
        </p>
      </div>

      <Bell className="text-blue-600" size={28} />
    </header>
  );
}

export default Topbar;