import { getStudentId } from "../../utils/auth";

export default function ParentAttendance() {
  const studentId = getStudentId();

  const attendanceData = {
    STU101: {
      present: 85,
      absent: 15,
      totalDays: 200,
      lastUpdated: "02 Feb 2026",
    },
    STU102: {
      present: 90,
      absent: 10,
      totalDays: 198,
      lastUpdated: "02 Feb 2026",
    },
  };

  const attendance = attendanceData[studentId];

  if (!attendance) {
    return (
      <div className="mt-16 ml-10 mr-10 text-red-400 text-sm text-center">
        Attendance data not available
      </div>
    );
  }

  /* ===== Pie chart math ===== */
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const presentOffset =
    circumference - (attendance.present / 100) * circumference;

  return (
    <div className="mt-16 ml-12 mr-12 max-w-5xl space-y-12">

      {/* ===== Page Title ===== */}
      <h2 className="text-sm uppercase tracking-[0.3em] text-gray-500 text-center">
        Attendance Summary
      </h2>

      {/* ===== COLOR SUMMARY CARDS ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Present"
          value={`${attendance.present}%`}
          color="emerald"
          icon="✅"
        />
        <SummaryCard
          title="Absent"
          value={`${attendance.absent}%`}
          color="rose"
          icon="❌"
        />
        <SummaryCard
          title="Total Days"
          value={attendance.totalDays}
          color="indigo"
          icon="📅"
        />
      </div>

      {/* ===== DETAILS + CHART ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* Left : Details */}
        <div className="space-y-4">
          <InfoRow icon="🆔" label="Student ID" value={studentId} />
          <InfoRow icon="⏱" label="Last Updated" value={attendance.lastUpdated} />
        </div>

        {/* Right : Pie Chart */}
        <div className="flex flex-col items-center">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#1e293b"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#10b981"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={presentOffset}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
          </svg>

          <p className="mt-3 text-xl font-semibold text-emerald-400">
            {attendance.present}%
          </p>
          <p className="text-xs text-gray-400">
            Overall Attendance
          </p>
        </div>
      </div>
    </div>
  );
}

/* ================= SUMMARY CARD ================= */

function SummaryCard({ title, value, color, icon }) {
  const colors = {
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    rose: "bg-rose-500/10 text-rose-400 border-rose-500/30",
    indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
  };

  return (
    <div
      className={`border ${colors[color]} rounded-lg px-6 py-5 flex items-center justify-between`}
    >
      <div>
        <p className="text-xs uppercase tracking-widest">{title}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
      <div className="text-3xl">{icon}</div>
    </div>
  );
}

/* ================= INFO ROW ================= */

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
      <div className="flex items-center gap-3 text-gray-400">
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <span className="font-medium text-gray-100">
        {value}
      </span>
    </div>
  );
}
