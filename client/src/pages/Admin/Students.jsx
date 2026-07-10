import { useEffect, useState } from "react";
import Sidebar from "../../components/Admin/Sidebar";
import Topbar from "../../components/Admin/Topbar";
import AddStudentForm from "../../components/Admin/AddStudentForm";
import StudentTable from "../../components/Admin/StudentTable";
import { getStudents } from "../../services/studentService";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const fetchStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students.filter((student) =>
    student.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-8">
        <Topbar />

        <AddStudentForm onStudentAdded={fetchStudents} />

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <input
            type="text"
            placeholder="Search Student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <StudentTable
          students={filteredStudents}
          refreshStudents={fetchStudents}
        />
      </div>
    </div>
  );
}

export default Students;