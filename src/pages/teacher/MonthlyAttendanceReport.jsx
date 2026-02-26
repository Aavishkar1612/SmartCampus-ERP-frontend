import { useMemo } from "react";
import "./MonthlyAttendanceReport.css";

const reportData = [
  { name: "Amit Patil", present: 22, absent: 2 },
  { name: "Sneha Kulkarni", present: 20, absent: 4 },
  { name: "Rahul Deshmukh", present: 18, absent: 6 },
  { name: "Neha Sharma", present: 24, absent: 0 },
  { name: "Rohit More", present: 19, absent: 5 },
  { name: "Pooja Jadhav", present: 23, absent: 1 },
  { name: "Akash Verma", present: 16, absent: 8 },
  { name: "Priya Singh", present: 21, absent: 3 },
];

export default function MonthlyAttendanceReport() {
  const enhancedData = reportData.map((s) => {
    const percent = Math.round(
      (s.present / (s.present + s.absent)) * 100
    );

    let status = "Average";
    if (percent >= 90) status = "Excellent";
    else if (percent >= 75) status = "Good";
    else if (percent < 60) status = "Poor";

    return { ...s, percent, status };
  });

  const stats = useMemo(() => {
    const percentages = enhancedData.map((s) => s.percent);
    const avg =
      percentages.reduce((a, b) => a + b, 0) / percentages.length;

    return {
      average: avg.toFixed(1),
      highest: Math.max(...percentages),
      lowest: Math.min(...percentages),
    };
  }, [enhancedData]);

  return (
    <div className="report-container">
      <h1 className="report-title">Monthly Attendance Report</h1>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <span>Class Average</span>
          <h2>{stats.average}%</h2>
        </div>

        <div className="summary-card success">
          <span>Highest</span>
          <h2>{stats.highest}%</h2>
        </div>

        <div className="summary-card danger">
          <span>Lowest</span>
          <h2>{stats.lowest}%</h2>
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Present</th>
              <th>Absent</th>
              <th>Attendance %</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {enhancedData.map((s, index) => (
              <tr key={index}>
                <td>{s.name}</td>
                <td>{s.present}</td>
                <td>{s.absent}</td>

                <td>
                  <div className="progress-bar">
                    <div
                      className="progress"
                      style={{ width: `${s.percent}%` }}
                    />
                  </div>
                  <span className="percent-text">{s.percent}%</span>
                </td>

                <td>
                  <span className={`badge ${s.status.toLowerCase()}`}>
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}