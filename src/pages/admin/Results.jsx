import { useState, useMemo } from "react";
import "./results.css";

const PASS_MARKS = 40;

const initialData = [
  { id: 1, name: "Aavishkar Bhosale", subject: "English", marks: 100 },
  { id: 2, name: "Sneha Patil", subject: "Science", marks: 92 },
  { id: 3, name: "Amit Verma", subject: "English", marks: 35 },
  { id: 4, name: "Neha Kulkarni", subject: "Physics", marks: 44 },
  { id: 5, name: "Rohit Deshmukh", subject: "Chemistry", marks: 67 },
  { id: 6, name: "Pooja Jadhav", subject: "Computer Science", marks: 88 },
  { id: 7, name: "Akash More", subject: "History", marks: 51 },
];

export default function Results() {
  const [results, setResults] = useState(initialData);
  const [selected, setSelected] = useState(null);
  const [editMarks, setEditMarks] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [sortBy, setSortBy] = useState("none");
  const [showAdd, setShowAdd] = useState(false);

  const isPass = (m) => m >= PASS_MARKS;

  const grade = (m) =>
    m >= 85 ? "A+" :
    m >= 75 ? "A" :
    m >= 60 ? "B" :
    m >= 40 ? "C" : "F";

  const subjects = ["All", ...new Set(results.map(r => r.subject))];

  const filteredResults = useMemo(() => {
    let data = [...results];

    data = data.filter(r =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.subject.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (subjectFilter !== "All") {
      data = data.filter(r => r.subject === subjectFilter);
    }

    if (sortBy === "marks") {
      data.sort((a, b) => b.marks - a.marks);
    }

    if (sortBy === "name") {
      data.sort((a, b) => a.name.localeCompare(b.name));
    }

    return data;
  }, [results, searchQuery, subjectFilter, sortBy]);

  const stats = useMemo(() => {
    const total = results.length;
    const passed = results.filter(r => isPass(r.marks)).length;
    const failed = total - passed;
    const avg = total
      ? (results.reduce((s, r) => s + r.marks, 0) / total).toFixed(1)
      : 0;
    return { total, passed, failed, avg };
  }, [results]);

  const handleDelete = (id) => {
    if (window.confirm("Delete this record?")) {
      setResults(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleSave = () => {
    const val = Number(editMarks);
    if (val < 0 || val > 100) return alert("Marks must be 0–100");

    setResults(prev =>
      prev.map(r =>
        r.id === selected.id ? { ...r, marks: val } : r
      )
    );
    setSelected(null);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const form = e.target;

    const newEntry = {
      id: Date.now(),
      name: form.name.value,
      subject: form.subject.value,
      marks: Number(form.marks.value),
    };

    setResults(prev => [newEntry, ...prev]);
    form.reset();
    setShowAdd(false);
  };

  return (
    <div className="results-container">

      {/* Header */}
      <div className="header">
        <div>
          <h1>Student Results</h1>
          <p>Manage and analyze examination performance</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAdd(true)}>
          + Add Result
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <Stat label="Total Students" value={stats.total} />
        <Stat label="Passed" value={stats.passed} type="success" />
        <Stat label="Failed" value={stats.failed} type="danger" />
        <Stat label="Average Marks" value={stats.avg} />
      </div>

      {/* Filters */}
      <div className="filters">
        <input
          className="input"
          placeholder="Search student or subject..."
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <select
          className="input"
          onChange={(e) => setSubjectFilter(e.target.value)}
        >
          {subjects.map(s => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <select
          className="input"
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="none">Sort By</option>
          <option value="marks">Marks</option>
          <option value="name">Name</option>
        </select>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Subject</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredResults.map(r => (
              <tr key={r.id}>
                
                {/* 🔥 Name column updated */}
                <td className="student-name">{r.name}</td>

                <td>{r.subject}</td>

                <td>
                  <strong>{r.marks}</strong>
                  <div className="progress-bar">
                    <div
                      className={isPass(r.marks) ? "progress pass" : "progress fail"}
                      style={{ width: `${r.marks}%` }}
                    />
                  </div>
                </td>

                <td>{grade(r.marks)}</td>

                <td>
                  <span className={isPass(r.marks) ? "badge pass" : "badge fail"}>
                    {isPass(r.marks) ? "PASS" : "FAIL"}
                  </span>
                </td>

                <td>
                  <button
                    className="btn-link"
                    onClick={() => {
                      setSelected(r);
                      setEditMarks(r.marks);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-link danger"
                    onClick={() => handleDelete(r.id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {selected && (
        <Modal title="Edit Marks" onClose={() => setSelected(null)}>
          <input
            type="number"
            value={editMarks}
            onChange={(e) => setEditMarks(e.target.value)}
            className="input"
          />
          <button className="btn-primary full" onClick={handleSave}>
            Save Changes
          </button>
        </Modal>
      )}

      {/* Add Modal */}
      {showAdd && (
        <Modal title="Add Result" onClose={() => setShowAdd(false)}>
          <form onSubmit={handleAdd}>
            <input name="name" required placeholder="Student Name" className="input" />
            <input name="subject" required placeholder="Subject" className="input" />
            <input name="marks" required type="number" placeholder="Marks" className="input" />
            <button className="btn-primary full">Add Result</button>
          </form>
        </Modal>
      )}

    </div>
  );
}

function Stat({ label, value, type }) {
  return (
    <div className={`stat-card ${type || ""}`}>
      <span>{label}</span>
      <h2>{value}</h2>
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>{title}</h3>
        {children}
        <button className="cancel-btn" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}