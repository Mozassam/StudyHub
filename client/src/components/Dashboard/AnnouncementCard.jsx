import { Bell } from "lucide-react";

const announcements = [
  "📢 Library will remain closed on Sunday.",
  "📢 New AC installed on the First Floor.",
  "📢 Membership renewal starts from 25 July.",
  "📢 Maintain silence inside the study room.",
];

function AnnouncementCard() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-6">

      <div className="flex items-center gap-3 mb-5">
        <Bell className="text-blue-600" />
        <h2 className="text-2xl font-bold">
          Latest Announcements
        </h2>
      </div>

      <div className="space-y-4">

        {announcements.map((announcement, index) => (
          <div
            key={index}
            className="border-l-4 border-blue-600 bg-slate-50 p-4 rounded"
          >
            {announcement}
          </div>
        ))}

      </div>

    </div>
  );
}

export default AnnouncementCard;