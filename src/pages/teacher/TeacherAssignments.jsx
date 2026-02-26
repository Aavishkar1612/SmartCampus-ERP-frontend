import { useState } from "react";
import "./TeacherAssignments.css";

export default function TeacherAssignments() {
  const [assignments, setAssignments] = useState([
    { id: 1, title: "Math Homework", dueDate: "2026-03-10", grade: "" },
    { id: 2, title: "Science Project", dueDate: "2026-03-15", grade: "" },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");

  /* ---------- Add Assignment ---------- */
  const addAssignment = () => {
    if (!newTitle || !newDate) {
      alert("Please enter title and due date");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title: newTitle,
      dueDate: newDate,
      grade: "",
    };

    setAssignments([newAssignment, ...assignments]);
    setNewTitle("");
    setNewDate("");
  };

  /* ---------- Grade Assignment ---------- */
  const gradeAssignment = (id, grade) => {
    if (grade !== "" && (grade < 0 || grade > 100)) return;

    setAssignments(
      assignments.map((a) =>
        a.id === id ? { ...a, grade } : a
      )
    );
  };

  /* ---------- Delete Assignment ---------- */
  const deleteAssignment = (id) => {
    if (window.confirm("Delete this assignment?")) {
      setAssignments(assignments.filter((a) => a.id !== id));
    }
  };

  /* ---------- Grade Status ---------- */
  const getStatus = (grade) => {
    if (grade >= 85) return "Excellent";
    if (grade >= 70) return "Good";
    if (grade >= 50) return "Average";
    if (grade !== "") return "Poor";
    return "";
  };

  return (
    <div className="assignments-container">

      {/* HEADER */}
      <div className="page-header">
        <h1>Assignment Management</h1>
        <p>Upload assignments and grade student submissions</p>
      </div>

      {/* UPLOAD SECTION */}
      <div className="card">
        <h2>Upload New Assignment</h2>

        <div className="form-grid">
          <input
            type="text"
            placeholder="Assignment Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="input"
          />

          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="input"
          />

          <button className="btn primary" onClick={addAssignment}>
            Add Assignment
          </button>
        </div>
      </div>

      {/* ASSIGNMENTS TABLE */}
      <div className="card">
        <h2>Grade Assignments</h2>

        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Due Date</th>
              <th>Grade</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {assignments.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty">
                  No assignments available
                </td>
              </tr>
            ) : (
              assignments.map((a) => (
                <tr key={a.id}>
                  <td>{a.title}</td>
                  <td>{a.dueDate}</td>

                  <td>
                    <input
                      type="number"
                      value={a.grade}
                      onChange={(e) =>
                        gradeAssignment(a.id, e.target.value)
                      }
                      className="grade-input"
                      placeholder="0-100"
                    />
                  </td>

                  <td>
                    <span
                      className={`badge ${getStatus(a.grade).toLowerCase()}`}
                    >
                      {getStatus(a.grade)}
                    </span>
                  </td>

                  <td>
                    <button
                      className="btn danger"
                      onClick={() => deleteAssignment(a.id)}
                    >
                      Delete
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