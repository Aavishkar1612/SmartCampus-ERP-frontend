import { useState } from "react";
import "./TeacherAttendance.css";

const students = [
  { id: 1, name: "Amit Patil", roll: "01" },
  { id: 2, name: "Sneha Kulkarni", roll: "02" },
  { id: 3, name: "Rahul Deshmukh", roll: "03" },
];

export default function TeacherAttendance() {
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState("");
  const [subject, setSubject] = useState("");

  const toggleAttendance = (id, status) => {
    setAttendance({ ...attendance, [id]: status });
  };

  const presentCount = Object.values(attendance).filter(
    (s) => s === "Present"
  ).length;

  const absentCount = Object.values(attendance).filter(
    (s) => s === "Absent"
  ).length;

  const saveAttendance = () => {
    if (!date || !subject) {
      alert("Please select date and subject");
      return;
    }

    const record = {
      date,
      subject,
      attendance,
    };

    localStorage.setItem("attendanceRecord", JSON.stringify(record));
    alert("Attendance saved successfully ✅");
  };

  const resetAttendance = () => {
    setAttendance({});
  };

  return (
    <div className="attendance-container">
      <h1 className="page-title">Mark Attendance</h1>

      {/* Controls */}
      <div className="controls-box">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="input"
        />

        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="input"
        >
          <option value="">Select Subject</option>
          <option>Mathematics</option>
          <option>Science</option>
          <option>Computer Networks</option>
        </select>
      </div>

      {/* Attendance Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Roll</th>
              <th>Student Name</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.roll}</td>
                <td>{s.name}</td>
                <td className="status-cell">
                  <button
                    onClick={() => toggleAttendance(s.id, "Present")}
                    className={
                      attendance[s.id] === "Present"
                        ? "btn present active"
                        : "btn present"
                    }
                  >
                    Present
                  </button>

                  <button
                    onClick={() => toggleAttendance(s.id, "Absent")}
                    className={
                      attendance[s.id] === "Absent"
                        ? "btn absent active"
                        : "btn absent"
                    }
                  >
                    Absent
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="summary">
        <span className="present-text">Present: {presentCount}</span>
        <span className="absent-text">Absent: {absentCount}</span>
      </div>

      {/* Actions */}
      <div className="action-buttons">
        <button onClick={saveAttendance} className="save-btn">
          Save Attendance
        </button>

        <button onClick={resetAttendance} className="reset-btn">
          Reset
        </button>
      </div>
    </div>
  );
}