import Sidebar from "../../components/Admin/Sidebar";
import Topbar from "../../components/Admin/Topbar";
import SeatGrid from "../../components/Admin/SeatGrid";

function Seats() {
  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-8">
        <Topbar />

        <h1 className="text-3xl font-bold mb-8">
          Seat Management
        </h1>

        <SeatGrid />
      </div>
    </div>
  );
}

export default Seats;