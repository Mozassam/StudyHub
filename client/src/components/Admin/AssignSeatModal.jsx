import { useEffect, useState } from "react";
import { getStudents } from "../../services/studentService";
import { assignSeat } from "../../services/seatService";

function AssignSeatModal({ seat, onClose, onAssigned }) {
  const [students, setStudents] = useState([]);
  const [studentId, setStudentId] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (err) {
        console.error(err);
      }
    };

    if (seat) {
      fetchStudents();
    }
  }, [seat]);

  if (!seat) return null;

  const handleAssign = async () => {
    if (!studentId) {
      alert("Please select a student.");
      return;
    }

    try {
      await assignSeat(seat._id, studentId);

      alert("Seat assigned successfully");

      onAssigned();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to assign seat");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-8 w-[450px]">

        <h2 className="text-2xl font-bold mb-6">
          Assign Seat {seat.seatNumber}
        </h2>

        <select
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          className="w-full border rounded-lg p-3 mb-6"
        >
          <option value="">Select Student</option>

          {students.map((student) => (
            <option key={student._id} value={student._id}>
              {student.fullName}
            </option>
          ))}
        </select>

        <div className="flex gap-4">
          <button
            onClick={handleAssign}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg"
          >
            Assign
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-gray-500 text-white py-3 rounded-lg"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}

export default AssignSeatModal;