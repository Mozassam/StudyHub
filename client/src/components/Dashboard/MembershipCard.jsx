import { CreditCard, Calendar, Clock3 } from "lucide-react";

function MembershipCard() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-6">
        Membership Details
      </h2>

      <div className="space-y-5">

        <div className="flex items-center gap-4">
          <CreditCard className="text-blue-600" />
          <div>
            <p className="text-gray-500">Plan</p>
            <h3 className="font-semibold">
              Monthly Plan
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Calendar className="text-green-600" />
          <div>
            <p className="text-gray-500">Start Date</p>
            <h3 className="font-semibold">
              10 July 2026
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Clock3 className="text-orange-600" />
          <div>
            <p className="text-gray-500">Expiry Date</p>
            <h3 className="font-semibold">
              10 August 2026
            </h3>
          </div>
        </div>

      </div>

    </div>
  );
}

export default MembershipCard;