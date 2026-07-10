function SeatCard({ seat, onClick }) {
  const isOccupied = seat.status === "Occupied";

  return (
    <div
      onClick={() => onClick(seat)}
      className={`rounded-xl p-5 text-center cursor-pointer shadow-md transition hover:scale-105 ${
        isOccupied
          ? "bg-red-500 text-white"
          : "bg-green-500 text-white"
      }`}
    >
      <h2 className="text-2xl font-bold">
        {seat.seatNumber}
      </h2>

      {isOccupied && (
        <p className="mt-2 font-semibold">
          {seat.student?.fullName}
        </p>
      )}

      <p className="mt-2">
        {seat.status}
      </p>
    </div>
  );
}

export default SeatCard;