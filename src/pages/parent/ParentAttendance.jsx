import { getStudentId } from "../../utils/auth";
import "./ParentAttendance.css";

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
      <div className="attendance-error">
        Attendance data not available
      </div>
    );
  }

  /* ===== Circular Progress Math ===== */
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const progressOffset =
    circumference - (attendance.present / 100) * circumference;

  return (
    <div className="attendance-container">

      <h2 className="attendance-title">Attendance Summary</h2>

      {/* ===== Summary Cards ===== */}
      <div className="summary-grid">
        <SummaryCard
          title="Present"
          value={`${attendance.present}%`}
          type="present"
          icon="✅"
        />
        <SummaryCard
          title="Absent"
          value={`${attendance.absent}%`}
          type="absent"
          icon="❌"
        />
        <SummaryCard
          title="Total Days"
          value={attendance.totalDays}
          type="total"
          icon="📅"
        />
      </div>

      {/* ===== Details & Chart ===== */}
      <div className="details-chart-grid">

        {/* Details */}
        <div className="attendance-details">
          <InfoRow icon="🆔" label="Student ID" value={studentId} />
          <InfoRow icon="⏱" label="Last Updated" value={attendance.lastUpdated} />
        </div>

        {/* Chart */}
        <div className="attendance-chart">
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="#1e293b"
              strokeWidth="12"
            />
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="#10b981"
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={progressOffset}
              strokeLinecap="round"
              transform="rotate(-90 70 70)"
            />
          </svg>

          <div className="chart-text">
            <span className="chart-percentage">
              {attendance.present}%
            </span>
            <span className="chart-label">
              Overall Attendance
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ===== Summary Card ===== */

function SummaryCard({ title, value, type, icon }) {
  return (
    <div className={`summary-card ${type}`}>
      <div>
        <p className="card-title">{title}</p>
        <p className="card-value">{value}</p>
      </div>
      <div className="card-icon">{icon}</div>
    </div>
  );
}

/* ===== Info Row ===== */

function InfoRow({ icon, label, value }) {
  return (
    <div className="info-row">
      <div className="info-left">
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <span className="info-value">{value}</span>
    </div>
  );
}