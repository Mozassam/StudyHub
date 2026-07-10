import { useEffect, useState } from "react";
import { updateStudent } from "../../services/studentService";

function EditStudentModal({ student, onClose, onUpdated }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    seatNumber: "",
    membershipPlan: "",
    membershipStatus: "",
    expiryDate: "",
  });

  useEffect(() => {
    if (student) {
      setFormData({
        fullName: student.fullName,
        email: student.email,
        phone: student.phone,
        seatNumber: student.seatNumber || "",
        membershipPlan: student.membershipPlan,
        membershipStatus: student.membershipStatus,
        expiryDate: student.expiryDate
          ? student.expiryDate.substring(0, 10)
          : "",
      });
    }
  }, [student]);

  if (!student) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateStudent(student._id, formData);

      alert("Student Updated Successfully");

      onUpdated();
      onClose();
    } catch (error) {
      alert("Update Failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-8 w-[600px]">
        <h2 className="text-2xl font-bold mb-6">Edit Student</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

          <input
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="border p-3 rounded"
            placeholder="Full Name"
          />

          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border p-3 rounded"
            placeholder="Email"
          />

          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="border p-3 rounded"
            placeholder="Phone"
          />

          <input
            name="seatNumber"
            value={formData.seatNumber}
            onChange={handleChange}
            className="border p-3 rounded"
            placeholder="Seat Number"
          />

          <select
            name="membershipPlan"
            value={formData.membershipPlan}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            <option>Daily</option>
            <option>Weekly</option>
            <option>Monthly</option>
            <option>Quarterly</option>
            <option>Yearly</option>
          </select>

          <select
            name="membershipStatus"
            value={formData.membershipStatus}
            onChange={handleChange}
            className="border p-3 rounded"
          >
            <option>Active</option>
            <option>Expired</option>
          </select>

          <input
            type="date"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            className="border p-3 rounded col-span-2"
          />

          <button
            className="bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
          >
            Save Changes
          </button>

          <button
            type="button"
            onClick={onClose}
            className="bg-gray-400 text-white py-3 rounded hover:bg-gray-500"
          >
            Cancel
          </button>

        </form>
      </div>
    </div>
  );
}

export default EditStudentModal;