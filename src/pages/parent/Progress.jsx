const subjects = [
  { name: "Mathematics", grade: "A", score: 78 },
  { name: "Science", grade: "A+", score: 85 },
  { name: "English", grade: "B+", score: 72 },
  { name: "History", grade: "B", score: 68 },
  { name: "Computer", grade: "A+", score: 90 },
];

export default function ParentProgress() {
  return (
    <div className="mt-16 ml-12 mr-12 max-w-5xl space-y-10">

      {/* ===== Page Title ===== */}
      <h2 className="text-sm uppercase tracking-[0.35em] text-gray-500 text-center">
        Student Academic Progress
      </h2>

      {/* ===== Progress Grid ===== */}
      <div className="bg-slate-900 border border-slate-700 rounded-lg p-6">

        <SectionTitle title="Subject-wise Performance Overview" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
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
  return (
    <h3 className="text-xs uppercase tracking-widest text-gray-400 border-b border-slate-700 pb-2">
      {title}
    </h3>
  );
}

function ProgressCard({ subject, score, grade }) {
  const barColor =
    score >= 85
      ? "bg-emerald-500"
      : score >= 70
      ? "bg-indigo-500"
      : "bg-yellow-500";

  const gradeColor =
    grade === "A+" || grade === "A"
      ? "text-emerald-400"
      : grade.startsWith("B")
      ? "text-indigo-400"
      : "text-yellow-400";

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 space-y-3 hover:bg-slate-700 transition">

      {/* Subject */}
      <p className="text-gray-300 text-sm font-medium">{subject}</p>

      {/* Score */}
      <div className="flex items-end justify-between">
        <p className="text-3xl font-bold text-white">
          {score}
          <span className="text-sm text-gray-400">%</span>
        </p>
        <span className={`text-sm font-semibold ${gradeColor}`}>
          {grade}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
        <div
          className={`${barColor} h-2`}
          style={{ width: `${score}%` }}
        ></div>
      </div>

      {/* Status */}
      <p className="text-xs text-gray-400 text-right">
        Performance Status
      </p>
    </div>
  );
}
