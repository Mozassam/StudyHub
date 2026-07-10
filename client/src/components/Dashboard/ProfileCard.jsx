import { User, Mail, Phone } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function ProfileCard() {
  const { user } = useAuth();

  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-6">
        My Profile
      </h2>

      <div className="space-y-5">

        <div className="flex items-center gap-4">
          <User className="text-blue-600" />
          <div>
            <p className="text-gray-500">Full Name</p>
            <h3 className="font-semibold">
              {user?.fullName}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Mail className="text-blue-600" />
          <div>
            <p className="text-gray-500">Email</p>
            <h3 className="font-semibold">
              {user?.email}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Phone className="text-blue-600" />
          <div>
            <p className="text-gray-500">Phone</p>
            <h3 className="font-semibold">
              {user?.phone || "Not Available"}
            </h3>
          </div>
        </div>

      </div>

    </div>
  );
}

export default ProfileCard;