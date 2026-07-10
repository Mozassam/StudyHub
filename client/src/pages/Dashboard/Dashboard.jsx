import Sidebar from "../../components/Dashboard/Sidebar";
import Topbar from "../../components/Dashboard/Topbar";
import ProfileCard from "../../components/Dashboard/ProfileCard";
import SeatCard from "../../components/Dashboard/SeatCard";
import MembershipCard from "../../components/Dashboard/MembershipCard";
import StatCard from "../../components/Dashboard/StatCard";
import AnnouncementCard from "../../components/Dashboard/AnnouncementCard";


function Dashboard() {
  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-8">
        <Topbar />

        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          <ProfileCard />

          <SeatCard />

          <MembershipCard />

          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <StatCard
              title="Attendance"
              value="28 Days"
              color="text-blue-600"
            />

            <StatCard
              title="Days Remaining"
              value="18"
              color="text-green-600"
            />

            <StatCard title="Payments" value="₹1500" color="text-purple-600" />
          </div>

          <AnnouncementCard />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
