import { useEffect, useState } from "react";
import { getSeats } from "../../services/seatService";
import SeatCard from "./SeatCard";
import AssignSeatModal from "./AssignSeatModal";

function SeatGrid() {
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);

  const fetchSeats = async () => {
    try {
      const data = await getSeats();
      setSeats(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSeats();
  }, []);

  const available = seats.filter(
    (seat) => seat.status === "Available"
  ).length;

  const occupied = seats.filter(
    (seat) => seat.status === "Occupied"
  ).length;

  const handleSeatClick = (seat) => {
    if (seat.status === "Occupied") {
      alert(
        `Seat ${seat.seatNumber} is already occupied by ${
          seat.student?.fullName || "a student"
        }`
      );
      return;
    }

    setSelectedSeat(seat);
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-green-500 text-white rounded-xl p-5 text-center">
          <h2 className="text-3xl font-bold">{available}</h2>
          <p>Available</p>
        </div>

        <div className="bg-red-500 text-white rounded-xl p-5 text-center">
          <h2 className="text-3xl font-bold">{occupied}</h2>
          <p>Occupied</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {seats.map((seat) => (
          <SeatCard
            key={seat._id}
            seat={seat}
            onClick={handleSeatClick}
          />
        ))}
      </div>

      <AssignSeatModal
        seat={selectedSeat}
        onClose={() => setSelectedSeat(null)}
        onAssigned={fetchSeats}
      />
    </>
  );
}

export default SeatGrid;