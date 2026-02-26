import { useState } from "react";
import "./ClassAssign.css";

export default function ClassAssign() {
  const [student, setStudent] = useState("");
  const [manualStudent, setManualStudent] = useState("");
  const [useManual, setUseManual] = useState(false);

  const [className, setClassName] = useState("");
  const [section, setSection] = useState("");
  const [assignments, setAssignments] = useState([]);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const students = [
    "Rahul Sharma",
    "Ananya Patil",
    "Rohit Verma",
    "Sneha Kulkarni",
  ];
  const classes = ["FY", "SY", "TY"];
  const sections = ["A", "B", "C"];

  const assignClass = async () => {
    setError("");
    setSuccess("");

    const finalStudent = useManual
      ? manualStudent.trim()
      : student;

    if (!finalStudent || !className || !section) {
      setError("All fields are required");
      return;
    }

    const duplicate = assignments.find(
      (a) =>
        a.student === finalStudent &&
        a.className === className &&
        a.section === section
    );

    if (duplicate) {
      setError(
        "This student is already assigned to this class & section"
      );
      return;
    }

    setLoading(true);

    await new Promise((res) => setTimeout(res, 700));

    setAssignments((prev) => [
      ...prev,
      {
        id: Date.now(),
        student: finalStudent,
        className,
        section,
      },
    ]);

    setStudent("");
    setManualStudent("");
    setClassName("");
    setSection("");
    setSuccess("Student assigned successfully");
    setLoading(false);
  };

  return (
    <div className="class-container">
      {/* HEADER */}
      <div className="page-header">
        <h1>Class & Section Assignment</h1>
        <p>Assign students to classes and sections (Admin Control)</p>
      </div>

      {/* FORM CARD */}
      <div className="card form-card">
        <h2>Assign Student</h2>

        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}

        {!useManual ? (
          <div className="form-group">
            <label>Select Student</label>
            <select
              value={student}
              onChange={(e) => setStudent(e.target.value)}
            >
              <option value="">Select Existing Student</option>
              {students.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        ) : (
          <div className="form-group">
            <label>Student Name</label>
            <input
              type="text"
              placeholder="Enter Student Name"
              value={manualStudent}
              onChange={(e) =>
                setManualStudent(e.target.value)
              }
            />
          </div>
        )}

        <button
          className="link-button"
          onClick={() => {
            setUseManual(!useManual);
            setStudent("");
            setManualStudent("");
          }}
        >
          {useManual
            ? "Select from existing students"
            : "Add student manually"}
        </button>

        <div className="grid-2">
          <div className="form-group">
            <label>Class</label>
            <select
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            >
              <option value="">Select Class</option>
              {classes.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Section</label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option value="">Select Section</option>
              {sections.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          className="primary-button"
          onClick={assignClass}
          disabled={loading}
        >
          {loading ? "Assigning..." : "Assign Student"}
        </button>
      </div>

      {/* ASSIGNMENTS TABLE */}
      <div className="card table-card">
        <h2>Assigned Students</h2>

        {assignments.length === 0 ? (
          <p className="empty-text">
            No students assigned yet.
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Section</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((a) => (
                <tr key={a.id}>
                  <td>{a.student}</td>
                  <td>{a.className}</td>
                  <td>{a.section}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}