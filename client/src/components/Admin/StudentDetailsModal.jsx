function StudentDetailsModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-8 w-[500px]">

        <h2 className="text-2xl font-bold mb-6">
          Student Details
        </h2>

        <div className="space-y-3">

          <p><strong>Name:</strong> {student.fullName}</p>

          <p><strong>Email:</strong> {student.email}</p>

          <p><strong>Phone:</strong> {student.phone}</p>

          <p><strong>Seat:</strong> {student.seatNumber || "-"}</p>

          <p><strong>Membership:</strong> {student.membershipPlan}</p>

          <p><strong>Status:</strong> {student.membershipStatus}</p>

          <p>
            <strong>Joining:</strong>{" "}
            {new Date(student.joiningDate).toLocaleDateString()}
          </p>

          <p>
            <strong>Expiry:</strong>{" "}
            {new Date(student.expiryDate).toLocaleDateString()}
          </p>

        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Close
        </button>

      </div>
    </div>
  );
}

export default StudentDetailsModal;