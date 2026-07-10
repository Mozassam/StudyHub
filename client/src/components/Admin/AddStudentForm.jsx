import { useState } from "react";
import { addStudent } from "../../services/studentService";

function AddStudentForm({ onStudentAdded }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    seatNumber: "",
    membershipPlan: "Monthly",
    membershipStatus: "Active",
    expiryDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addStudent(formData);

      alert("Student Added Successfully");

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        seatNumber: "",
        membershipPlan: "Monthly",
        membershipStatus: "Active",
        expiryDate: "",
      });

      onStudentAdded();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add student");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">

      <h2 className="text-2xl font-bold mb-6">
        Add Student
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-4"
      >

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="text"
          name="seatNumber"
          placeholder="Seat Number"
          value={formData.seatNumber}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <select
          name="membershipPlan"
          value={formData.membershipPlan}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        >
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
          <option>Quarterly</option>
          <option>Yearly</option>
        </select>

        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white rounded-lg py-3 hover:bg-blue-700 md:col-span-2"
        >
          Add Student
        </button>

      </form>

    </div>
  );
}

export default AddStudentForm;