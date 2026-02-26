import { useEffect, useState } from "react";
import { getStudents } from "../../api/student.service";
import "./Students.css"; 

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [form, setForm] = useState({
    name: "",
    class: "",
    status: "Active",
  });

  const [formError, setFormError] = useState("");

  /* ================= FETCH STUDENTS ================= */
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const data = await getStudents();
        setStudents(data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load students");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  /* ================= ADD STUDENT ================= */
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (!form.name.trim() || !form.class.trim()) {
      setFormError("Name and Class are required.");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: form.name.trim(),
      class: form.class.trim(),
      status: form.status,
    };

    setStudents((prev) => [newStudent, ...prev]);

    setForm({
      name: "",
      class: "",
      status: "Active",
    });
  };

  return (
    <div className="students-container">
      {/* HEADER */}
      <div className="students-header">
        <h1>Student Management</h1>
        <span>Total: {students.length}</span>
      </div>

      {/* ADD STUDENT CARD */}
      <div className="students-card">
        <h2>Add New Student</h2>

        <form onSubmit={handleSubmit} className="students-form">
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="class"
            placeholder="Class"
            value={form.class}
            onChange={handleChange}
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <button
            type="submit"
            disabled={!form.name.trim() || !form.class.trim()}
          >
            Add Student
          </button>
        </form>

        {formError && (
          <p className="form-error">{formError}</p>
        )}
      </div>

      {/* STUDENTS TABLE */}
      <div className="students-card">
        {loading && <div className="state-msg">Loading students...</div>}
        {error && <div className="state-error">{error}</div>}

        {!loading && !error && students.length === 0 && (
          <div className="state-msg">No students found.</div>
        )}

        {!loading && !error && students.length > 0 && (
          <table className="students-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Class</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.class}</td>
                  <td>
                    <span
                      className={
                        s.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }
                    >
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}