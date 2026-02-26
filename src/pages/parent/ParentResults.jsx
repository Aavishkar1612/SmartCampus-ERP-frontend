import { getStudentId } from "../../utils/auth";
import "./ParentResults.css";

export default function ParentResults() {
  const studentId = getStudentId();

  const resultsData = {
    STU101: {
      Mathematics: 85,
      Science: 78,
      English: 88,
      History: 92,
    },
  };

  const results = resultsData[studentId] || {};
  const subjects = Object.entries(results);

  const total = subjects.reduce((sum, [, m]) => sum + m, 0);
  const percentage = subjects.length
    ? Math.round(total / subjects.length)
    : 0;

  const grade =
    percentage >= 85
      ? "Distinction"
      : percentage >= 70
      ? "First Class"
      : percentage >= 50
      ? "Second Class"
      : "Fail";

  return (
    <div className="results-container">

      {/* ===== Header ===== */}
      <div className="results-header">
        <p className="board-title">Academic Examination Board</p>
        <h2 className="main-title">Statement of Results</h2>
        <p className="subtitle">
          This document certifies the academic performance of the student
        </p>
      </div>

      {/* ===== Honor Summary ===== */}
      <div className="honor-grid">
        <HonorCard
          title="Overall Percentage"
          value={`${percentage}%`}
          icon="🏅"
          type="emerald"
        />
        <HonorCard
          title="Final Classification"
          value={grade}
          icon="🎓"
          type="indigo"
        />
        <HonorCard
          title="Student ID"
          value={studentId}
          icon="🆔"
          type="amber"
        />
      </div>

      {/* ===== Subject Results ===== */}
      <div className="subject-section">
        <SectionTitle title="Subject-wise Evaluation" />

        <div className="subject-grid">
          {subjects.map(([subject, marks]) => (
            <ResultTile
              key={subject}
              subject={subject}
              marks={marks}
            />
          ))}
        </div>
      </div>

      {/* ===== Footer ===== */}
      <div className="results-footer">
        Issued under the authority of the Academic Council • Confidential Document
      </div>
    </div>
  );
}

/* ===== Honor Card ===== */

function HonorCard({ title, value, icon, type }) {
  return (
    <div className={`honor-card ${type}`}>
      <span className="honor-icon">{icon}</span>
      <p className="honor-title">{title}</p>
      <p className="honor-value">{value}</p>
    </div>
  );
}

/* ===== Result Tile ===== */

function ResultTile({ subject, marks }) {
  const status =
    marks >= 85
      ? "Distinction"
      : marks >= 70
      ? "Merit"
      : marks >= 50
      ? "Pass"
      : "Fail";

  const type =
    marks >= 85
      ? "emerald"
      : marks >= 70
      ? "indigo"
      : marks >= 50
      ? "yellow"
      : "red";

  return (
    <div className="result-tile">
      <p className="subject-name">{subject}</p>

      <p className="marks">
        {marks}
        <span className="out-of"> / 100</span>
      </p>

      <div className="progress-bar">
        <div
          className={`progress-fill ${type}`}
          style={{ width: `${marks}%` }}
        ></div>
      </div>

      <p className="status">{status}</p>
    </div>
  );
}

/* ===== Section Title ===== */

function SectionTitle({ title }) {
  return <h3 className="section-title">{title}</h3>;
}