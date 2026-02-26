import { useState } from "react";
import "./Attendance.css";

const initialData = [
  { id: 1, name: "Aavishkar Bhosale", class: "10-A", status: "Present" },
  { id: 2, name: "Sneha Patil", class: "9-B", status: "Absent" },
  { id: 3, name: "Sharvil Jadhav", class: "10-C", status: "Present" },
];

export default function Attendance() {
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [rows, setRows] = useState(initialData);
  const [saved, setSaved] = useState(false);

  const [newName, setNewName] = useState("");
  const [newClass, setNewClass] = useState("");

  /* ================= ADD STUDENT ================= */
  const handleAddStudent = () => {
    if (!newName.trim() || !newClass.trim()) return;

    setRows((prev) => [
      {
        id: Date.now(),
        name: newName.trim(),
        class: newClass.trim(),
        status: "Present",
      },
      ...prev,
    ]);

    setNewName("");
    setNewClass("");
    setSaved(false);
  };

  /* ================= TOGGLE STATUS ================= */
  const toggleStatus = (id) => {
    setRows((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "Present" ? "Absent" : "Present" }
          : s
      )
    );
    setSaved(false);
  };

  /* ================= FILTER DATA ================= */
  const filteredData = rows.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || s.status === filter;
    return matchesSearch && matchesFilter;
  });

  /* ================= SAVE ================= */
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="attendance-container">
      {/* HEADER */}
      <div className="attendance-header">
        <h1>Attendance Management</h1>
        <p>Track and manage daily student attendance</p>
      </div>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Present</option>
          <option>Absent</option>
        </select>

        <button className="btn-primary" onClick={handleSave}>
          Save Attendance
        </button>
      </div>

      {/* SUCCESS MESSAGE */}
      {saved && (
        <div className="success-message">
          Attendance saved successfully (demo)
        </div>
      )}

      {/* ADD STUDENT */}
      <div className="add-student-box">
        <h2>Quick Add Student</h2>

        <div className="add-row">
          <input
            type="text"
            placeholder="Student Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Class (e.g. 10-A)"
            value={newClass}
            onChange={(e) => setNewClass(e.target.value)}
          />

          <button className="btn-success" onClick={handleAddStudent}>
            Add Student
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Class</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-state">
                  No students found
                </td>
              </tr>
            ) : (
              filteredData.map((s) => (
                <tr key={s.id}>
                  <td className="name-cell">{s.name}</td>
                  <td>{s.class}</td>
                  <td>
                    <span
                      className={
                        s.status === "Present"
                          ? "badge-present"
                          : "badge-absent"
                      }
                    >
                      {s.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-dark"
                      onClick={() => toggleStatus(s.id)}
                    >
                      Toggle
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}