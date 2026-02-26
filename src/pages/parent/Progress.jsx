import "./ParentProgress.css";

const subjects = [
  { name: "Mathematics", grade: "A", score: 78 },
  { name: "Science", grade: "A+", score: 85 },
  { name: "English", grade: "B+", score: 72 },
  { name: "History", grade: "B", score: 68 },
  { name: "Computer", grade: "A+", score: 90 },
];

export default function ParentProgress() {
  return (
    <div className="progress-container">

      <h2 className="page-title">
        Student Academic Progress
      </h2>

      <div className="progress-box">
        <SectionTitle title="Subject-wise Performance Overview" />

        <div className="progress-grid">
          {subjects.map((sub) => (
            <ProgressCard
              key={sub.name}
              subject={sub.name}
              score={sub.score}
              grade={sub.grade}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= Helper Components ================= */

function SectionTitle({ title }) {
  return <h3 className="section-title">{title}</h3>;
}

function ProgressCard({ subject, score, grade }) {

  let barClass = "progress-bar-yellow";
  if (score >= 85) barClass = "progress-bar-green";
  else if (score >= 70) barClass = "progress-bar-blue";

  let gradeClass = "grade-yellow";
  if (grade === "A+" || grade === "A") gradeClass = "grade-green";
  else if (grade.startsWith("B")) gradeClass = "grade-blue";

  return (
    <div className="progress-card">

      <p className="subject-name">{subject}</p>

      <div className="score-row">
        <p className="score">
          {score}
          <span className="percent-symbol">%</span>
        </p>
        <span className={`grade ${gradeClass}`}>{grade}</span>
      </div>

      <div className="progress-bar-bg">
        <div
          className={`progress-bar ${barClass}`}
          style={{ width: `${score}%` }}
        ></div>
      </div>

      <p className="status-text">Performance Status</p>
    </div>
  );
}