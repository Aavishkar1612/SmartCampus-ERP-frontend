import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";

import "./Analytics.css";

const subjectData = [
  { subject: "Maths", score: 78 },
  { subject: "Science", score: 85 },
  { subject: "English", score: 72 },
  { subject: "History", score: 68 },
  { subject: "Computer", score: 90 },
];

const attendanceData = [
  { name: "Present", value: 82 },
  { name: "Absent", value: 18 },
];

const COLORS = ["#22c55e", "#ef4444"];

export default function Analytics() {
  return (
    <div className="analytics-container">
      <h1 className="page-title">Performance Analytics</h1>

      {/* Subject Performance */}
      <div className="chart-card">
        <h2 className="chart-title">Subject-wise Performance</h2>

        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={subjectData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subject" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="score" fill="#4f46e5" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Attendance Chart */}
      <div className="chart-card">
        <h2 className="chart-title">Attendance Overview</h2>

        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={attendanceData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={110}
              label
            >
              {attendanceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}