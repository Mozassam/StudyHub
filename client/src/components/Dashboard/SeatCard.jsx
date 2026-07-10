import { Armchair, Building2, CircleCheck } from "lucide-react";

function SeatCard() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-6">
        Seat Information
      </h2>

      <div className="space-y-5">

        <div className="flex items-center gap-4">
          <Armchair className="text-blue-600" />
          <div>
            <p className="text-gray-500">Seat Number</p>
            <h3 className="font-semibold">
              A-12
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Building2 className="text-blue-600" />
          <div>
            <p className="text-gray-500">Floor</p>
            <h3 className="font-semibold">
              First Floor
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <CircleCheck className="text-green-600" />
          <div>
            <p className="text-gray-500">Status</p>
            <h3 className="font-semibold text-green-600">
              Active
            </h3>
          </div>
        </div>

      </div>

    </div>
  );
}

export default SeatCard;