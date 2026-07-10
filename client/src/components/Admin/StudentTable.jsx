import { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { deleteStudent } from "../../services/studentService";
import StudentDetailsModal from "./StudentDetailsModal";
import EditStudentModal from "./EditStudentModal";

function StudentTable({ students, refreshStudents }) {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [editStudent, setEditStudent] = useState(null);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(id);
      alert("Student deleted successfully");
      refreshStudents();
    } catch (error) {
      console.error(error);
      alert("Failed to delete student");
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">
          Students ({students.length})
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="text-left p-3">Name</th>
              <th className="text-left p-3">Email</th>
              <th className="text-left p-3">Phone</th>
              <th className="text-left p-3">Seat</th>
              <th className="text-left p-3">Plan</th>
              <th className="text-left p-3">Status</th>
              <th className="text-center p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="text-center py-6 text-gray-500"
                >
                  No students found.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student._id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{student.fullName}</td>
                  <td className="p-3">{student.email}</td>
                  <td className="p-3">{student.phone}</td>
                  <td className="p-3">{student.seatNumber || "-"}</td>
                  <td className="p-3">{student.membershipPlan}</td>

                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        student.membershipStatus === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {student.membershipStatus}
                    </span>
                  </td>

                  <td className="p-3">
                    <div className="flex justify-center gap-4">
                      <Eye
                        size={20}
                        className="text-blue-600 cursor-pointer hover:scale-110"
                        onClick={() => setSelectedStudent(student)}
                      />

                      <Pencil
                        size={20}
                        className="text-green-600 cursor-pointer hover:scale-110"
                        onClick={() => setEditStudent(student)}
                      />

                      <Trash2
                        size={20}
                        className="text-red-600 cursor-pointer hover:scale-110"
                        onClick={() => handleDelete(student._id)}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <StudentDetailsModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />

      <EditStudentModal
        student={editStudent}
        onClose={() => setEditStudent(null)}
        onUpdated={refreshStudents}
      />
    </>
  );
}

export default StudentTable;