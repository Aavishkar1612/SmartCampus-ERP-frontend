import { getStudentId } from "../../utils/auth";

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
    <div className="mt-16 ml-12 mr-12 max-w-6xl space-y-16">

      {/* ===== CEREMONIAL HEADER ===== */}
      <div className="text-center space-y-4">
        <p className="text-xs uppercase tracking-[0.45em] text-gray-500">
          Academic Examination Board
        </p>
        <h2 className="text-3xl font-serif font-semibold text-white">
          Statement of Results
        </h2>
        <p className="text-sm text-gray-400">
          This document certifies the academic performance of the student
        </p>
      </div>

      {/* ===== HONOUR SUMMARY ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <HonorCard
          title="Overall Percentage"
          value={`${percentage}%`}
          icon="🏅"
          color="emerald"
        />

        <HonorCard
          title="Final Classification"
          value={grade}
          icon="🎓"
          color="indigo"
        />

        <HonorCard
          title="Student ID"
          value={studentId}
          icon="🆔"
          color="amber"
        />
      </div>

      {/* ===== SUBJECT RESULTS ===== */}
      <div className="space-y-6">
        <SectionTitle title="Subject-wise Evaluation" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {subjects.map(([subject, marks]) => (
            <ResultTile
              key={subject}
              subject={subject}
              marks={marks}
            />
          ))}
        </div>
      </div>

      {/* ===== FOOTER NOTE ===== */}
      <div className="text-center text-xs text-gray-500 italic pt-8 border-t border-slate-800">
        Issued under the authority of the Academic Council • Confidential Document
      </div>
    </div>
  );
}

/* ================= HONOUR CARD ================= */

function HonorCard({ title, value, icon, color }) {
  const colors = {
    emerald: "border-emerald-500/30 text-emerald-400",
    indigo: "border-indigo-500/30 text-indigo-400",
    amber: "border-amber-500/30 text-amber-400",
  };

  return (
    <div
      className={`border ${colors[color]} rounded-xl p-6 flex flex-col items-center justify-center space-y-3 bg-gradient-to-b from-slate-900 to-slate-800`}
    >
      <span className="text-4xl">{icon}</span>
      <p className="text-xs uppercase tracking-widest text-gray-400">
        {title}
      </p>
      <p className="text-2xl font-semibold text-white text-center">
        {value}
      </p>
    </div>
  );
}

/* ================= RESULT TILE ================= */

function ResultTile({ subject, marks }) {
  const status =
    marks >= 85
      ? "Distinction"
      : marks >= 70
      ? "Merit"
      : marks >= 50
      ? "Pass"
      : "Fail";

  const barColor =
    marks >= 85
      ? "bg-emerald-500"
      : marks >= 70
      ? "bg-indigo-500"
      : marks >= 50
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div className="border border-slate-700 rounded-lg p-5 space-y-4 bg-slate-900 hover:border-slate-500 transition">
      <p className="text-sm text-gray-300 font-medium">
        {subject}
      </p>

      <p className="text-3xl font-bold text-white">
        {marks}
        <span className="text-sm text-gray-400"> / 100</span>
      </p>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
        <div
          className={`${barColor} h-full rounded-full transition-all`}
          style={{ width: `${marks}%` }}
        />
      </div>

      <p className="text-xs uppercase tracking-widest text-gray-400">
        {status}
      </p>
    </div>
  );
}

/* ================= SECTION TITLE ================= */

function SectionTitle({ title }) {
  return (
    <h3 className="text-xs uppercase tracking-[0.3em] text-gray-400 border-b border-slate-700 pb-3">
      {title}
    </h3>
  );
}
